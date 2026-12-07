(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();const y=Object.freeze({obsidian:328968,indigoVoid:590874,plumVoid:1442601,abyssBlue:265512,opticWhite:16777215,gold:16766720,moltenGold:16754688,cyan:61695,magenta:16711833,ultraviolet:10289407,cobalt:22015,crimson:16716083,emerald:65416,acidLime:3800852,solarOrange:16733440}),je=Object.freeze({obsidian:"#050508",indigoVoid:"#09041A",plumVoid:"#160329",opticWhite:"#FFFFFF",gold:"#FFD700",moltenGold:"#FFA800",cyan:"#00F0FF",magenta:"#FF0099",ultraviolet:"#9D00FF",cobalt:"#0055FF",crimson:"#FF1133",emerald:"#00FF88",acidLime:"#39FF14",solarOrange:"#FF5500"}),vn=Object.freeze({initiate:{id:"initiate",label:"INITIATE",tagline:"Generous clocks, moderate hazards",timeMult:1.35,chaseSpeed:28,chaseDuration:15,hazardRate:1.35,stalkerSpeed:4.3,scoreMult:1,aiDepth:1},overdrive:{id:"overdrive",label:"OVERDRIVE",tagline:"Signature high-octane Vorath chaos",timeMult:1,chaseSpeed:37,chaseDuration:17,hazardRate:1,stalkerSpeed:5.5,scoreMult:1.5,aiDepth:2},nightmare:{id:"nightmare",label:"NIGHTMARE",tagline:"Razor timers, lethal reaper speed",timeMult:.78,chaseSpeed:46,chaseDuration:19,hazardRate:.72,stalkerSpeed:6.7,scoreMult:2.25,aiDepth:2}}),Se=Object.freeze([{id:"banquet",roman:"I",name:"THE BANQUET",puzzleTitle:"CURSED CAKE OVERDRIVE",subtitle:"Carve balanced guest slices before neon acid consumes the feast",classicRef:"7th Guest Cake Puzzle",accent:y.crimson,secondary:y.magenta,accentHex:je.crimson,secondaryHex:je.magenta,mural:"./assets/plates/banquet_mural.jpg",fmv:"./assets/fmv/fmv_obsidian_hearth.mp4",portalPos:[-11.8,2.7,-1.8],portalRotY:.78,introLine:"Six guests took their seats. Only one kept their skull. Slice clean — the frosting bites back.",phase2Line:"SECOND COURSE! Acidic oil-slick is bleeding through the icing. Carve fast or starve!",clearLine:"A surgical feast! Run — the dining hall hates empty plates!"},{id:"lab",roman:"II",name:"THE LAB",puzzleTitle:"OIL-SLICK INFECTION",subtitle:"Clone, leap, and detonate volatile spores in a timed mitosis duel",classicRef:"7th Guest Microscope Duel",accent:y.acidLime,secondary:y.ultraviolet,accentHex:je.acidLime,secondaryHex:je.ultraviolet,mural:"./assets/plates/lab_alchemy_dome.jpg",fmv:"./assets/fmv/fmv_grimoire_orb.mp4",portalPos:[-7.8,2.7,-7.2],portalRotY:.44,introLine:"Peer into the lens, mortal. One drop of my oil-slick devours empires. Show me your immune system.",phase2Line:"MUTATION PROTOCOL! Volatile lime spores armed. One chain reaction flips the entire slide!",clearLine:"Containment breached! Outrun what just crawled off the glass!"},{id:"study",roman:"III",name:"THE STUDY",puzzleTitle:"CLOCKWORK QUEENS",subtitle:"Crown zero-conflict crystal queens while smashing falling skeleton shards",classicRef:"7th Guest 8-Queens / Chess",accent:y.emerald,secondary:y.gold,accentHex:je.emerald,secondaryHex:je.gold,mural:"./assets/plates/study_clockwork_library.jpg",fmv:"./assets/fmv/fmv_neon_vault.mp4",portalPos:[-2.8,2.7,-10.3],portalRotY:.14,introLine:"Every queen covets every crown. Place them without crossing sightlines — before my skeletons drop.",phase2Line:"GRANDMASTER CLOCKWORK! Six queens, one locked relic, zero mercy. Watch the ceiling!",clearLine:"Checkmate, intruder. The library walls are closing to collect the board!"},{id:"chapel",roman:"IV",name:"THE CHAPEL",puzzleTitle:"PHANTOM ORGAN",subtitle:"Echo the haunted hymn, then survive the falling harmonic beam duel",classicRef:"7th Guest Pipe Organ",accent:y.cobalt,secondary:y.cyan,accentHex:je.cobalt,secondaryHex:je.cyan,mural:"./assets/plates/chapel_organ_altar.jpg",fmv:"./assets/fmv/fmv_eye_portal.mp4",portalPos:[2.8,2.7,-10.3],portalRotY:-.14,introLine:"Play what the mansion remembers. Every wrong pipe cracks another rib in the chandelier.",phase2Line:"FULL CATHEDRAL OVERDRIVE! Ride the falling chord beams — shatter crimson traps with SPACE!",clearLine:"The rose window hears you! Sprint to the Eye before the choir wakes!"},{id:"gallery",roman:"V",name:"THE GALLERY",puzzleTitle:"KNIGHTS SWAP BLITZ",subtitle:"Trade Gold and Oil-Slick Knights via L-leaps over erupting volcanic marble",classicRef:"7th Guest Knights Puzzle",accent:y.solarOrange,secondary:y.gold,accentHex:je.solarOrange,secondaryHex:je.gold,mural:"./assets/plates/gallery_knights_arena.jpg",fmv:"./assets/fmv/fmv_gallery_anvil.mp4",portalPos:[7.8,2.7,-7.2],portalRotY:-.44,introLine:"Two gold stallions. Two oil-slick nightmares. Trade their thrones without burning a single hoof.",phase2Line:"VOLCANIC MARBLE! The floor erupts beneath hesitant riders — dodge crimson fissures!",clearLine:"A royal transposition! Outrun the gallery portraits behind you!"},{id:"belfry",roman:"VI",name:"THE BELFRY",puzzleTitle:"SPIDERWEB LASER LOCK",subtitle:"Rotate stained-glass diamond prisms to ignite every crystal eye with twin beams",classicRef:"7th Guest Spider / Attic Lock",accent:y.ultraviolet,secondary:y.cyan,accentHex:je.ultraviolet,secondaryHex:je.cyan,mural:"./assets/plates/belfry_laser_web.jpg",fmv:"./assets/fmv/fmv_belfry_web.mp4",portalPos:[11.8,2.7,-1.8],portalRotY:-.78,introLine:"Bend my belfry lightning through every diamond facet. One dark eye keeps the attic barred.",phase2Line:"TWIN-BEAM OVERDRIVE! Cyan and magenta lasers converge while the great bells shake!",clearLine:"Every facet ablaze! The 7th Attic Eye cracks open overhead — RUN!"}]);function ns(a){return Se.find(t=>t.id===a)||Se[0]}const Br="vorath_seventh_guest_save_v1";function kr(){return{difficulty:"overdrive",mode:"title",activeWingId:null,isFinalEscape:!1,score:0,highScore:0,combo:0,maxCombo:0,multiplier:1,overdrive:0,bonusSeconds:0,health:3,maxHealth:3,sealsBroken:[],wingBestScores:{},wingRanks:{},parriesTotal:0,escapesCleared:0,settings:{bloom:!0,fmvOverlays:!0,subtitles:!0,eyeTracking:!0,touchDeck:"auto",musicVolume:.42,sfxVolume:.72,muted:!1}}}function jl(a){return a>=20?8:a>=14?6:a>=9?4:a>=5?3:a>=2?2:1}function Qo(a,t="overdrive"){const e=(vn[t]||vn.overdrive).scoreMult,i=a/e;return i>=5500?"S+":i>=4e3?"S":i>=2700?"A":i>=1600?"B":"C"}class Zl{constructor(t=null){this.storage=t||(typeof window<"u"?window.localStorage:null),this.data=kr(),this.listeners=new Set,this.load()}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}emit(){for(const t of this.listeners)t(this.data)}getDifficulty(){return vn[this.data.difficulty]||vn.overdrive}setDifficulty(t){vn[t]&&(this.data.difficulty=t,this.save(),this.emit())}addScore(t,e=1,i=8){e>0&&(this.data.combo+=e,this.data.combo>this.data.maxCombo&&(this.data.maxCombo=this.data.combo)),this.data.multiplier=jl(this.data.combo);const n=this.getDifficulty().scoreMult,s=Math.round(t*this.data.multiplier*n);return this.data.score+=s,this.data.score>this.data.highScore&&(this.data.highScore=this.data.score),this.data.overdrive=Math.min(100,this.data.overdrive+i),this.save(),this.emit(),s}breakCombo(t=12){this.data.combo=0,this.data.multiplier=1,this.data.overdrive=Math.max(0,this.data.overdrive-t),this.emit()}consumeOverdrive(t=100){return this.data.overdrive<t?!1:(this.data.overdrive=Math.max(0,this.data.overdrive-t),this.emit(),!0)}recordWingClear(t,e){this.data.sealsBroken.includes(t)||this.data.sealsBroken.push(t);const i=this.data.wingBestScores[t]||0;e>i&&(this.data.wingBestScores[t]=e,this.data.wingRanks[t]=Qo(e,this.data.difficulty)),this.save(),this.emit()}allSealsBroken(){return Se.every(t=>this.data.sealsBroken.includes(t.id))}resetCampaign(){const t=this.data.highScore,e=this.data.difficulty,i={...this.data.settings};this.data=kr(),this.data.highScore=t,this.data.difficulty=e,this.data.settings=i,this.save(),this.emit()}updateSetting(t,e){t in this.data.settings&&(this.data.settings[t]=e,this.save(),this.emit())}save(){if(this.storage)try{const t={difficulty:this.data.difficulty,highScore:this.data.highScore,sealsBroken:this.data.sealsBroken,wingBestScores:this.data.wingBestScores,wingRanks:this.data.wingRanks,parriesTotal:this.data.parriesTotal,escapesCleared:this.data.escapesCleared,settings:this.data.settings};this.storage.setItem(Br,JSON.stringify(t))}catch{}}load(){if(this.storage)try{const t=this.storage.getItem(Br);if(!t)return;const e=JSON.parse(t);e.difficulty&&vn[e.difficulty]&&(this.data.difficulty=e.difficulty),typeof e.highScore=="number"&&(this.data.highScore=e.highScore),Array.isArray(e.sealsBroken)&&(this.data.sealsBroken=e.sealsBroken.filter(i=>Se.some(n=>n.id===i))),e.wingBestScores&&typeof e.wingBestScores=="object"&&(this.data.wingBestScores=e.wingBestScores),e.wingRanks&&typeof e.wingRanks=="object"&&(this.data.wingRanks=e.wingRanks),typeof e.parriesTotal=="number"&&(this.data.parriesTotal=e.parriesTotal),typeof e.escapesCleared=="number"&&(this.data.escapesCleared=e.escapesCleared),e.settings&&typeof e.settings=="object"&&(this.data.settings={...this.data.settings,...e.settings})}catch{}}}const Jl="https://raw.githubusercontent.com/andrewwhitecog-tech/northstarprime-always-on/main/games/vorath-seventh-guest/",Ql=/\.(?:mp4|webm|mov|mkv|mp3|wav|m4a|ogg)(?:$|[?#])/i;function tc(a){const t=String(a||"").toLowerCase();return t==="northstarprime.net"||t.endsWith(".northstarprime.net")||t.endsWith(".github.io")}function Qi(a,t=typeof window<"u"?(e=>(e=window.location)==null?void 0:e.hostname)():""){if(typeof a!="string"||!a||/^(?:https?:|data:|blob:|\/)/i.test(a)||!Ql.test(a)||!tc(t))return a;const i=a.replace(/^\.\/+/,"");return i.split("/").includes("..")?a:`${Jl}${i}`}function ec(a,t=typeof window<"u"?(e=>(e=window.location)==null?void 0:e.hostname)():""){return typeof a!="string"||!a?"":/^(?:https?:|data:|blob:|\/)/i.test(a)?a:a.startsWith("./")||a.startsWith("assets/")?Qi(a,t):Qi(`./assets/voice/${a}`,t)}const zr={foyer:"./assets/audio/bgm_foyer_nocturne.mp3",puzzle:"./assets/audio/bgm_subterranean_vorath_suno_loop.mp3",action:"./assets/audio/bgm_vorath_obsidian_loom_136bpm_loop.mp3"},ic={impact:"./assets/audio/sfx_obsidian_impact.mp3",chime:"./assets/audio/sfx_oilslick_shard_chime.mp3",burst:"./assets/audio/sfx_prism_burst_ignition.mp3",slash:"./assets/audio/sfx_scythe_slash_sparks.mp3",bell:"./assets/audio/sfx_vorath_trial_bell.mp3",portal:"./assets/audio/sfx_eye_portal_chime.mp3",whisper:"./assets/audio/sfx_vorath_whisper.mp3"};class nc{constructor(t){this.state=t,this.ctx=null,this.masterGain=null,this.musicGain=null,this.sfxGain=null,this.reverbNode=null,this.unlocked=!1,this.currentTrackKey=null,this.trackElements={},this.sfxBuffers={},this.voiceBuffers={},this.activeVoiceSrc=null,this.voiceAnalyser=null,this.voiceData=null,this.hostPulse=0}unlock(){if(this.unlocked){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}this.unlocked=!0;try{const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.musicGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.reverbNode=this._buildCathedralImpulse(1.9,2.8),this.voiceAnalyser=this.ctx.createAnalyser(),this.voiceAnalyser.fftSize=64,this.voiceData=new Uint8Array(this.voiceAnalyser.frequencyBinCount),this.voiceAnalyser.connect(this.sfxGain);const e=this.ctx.createGain();if(e.gain.value=.34,this.musicGain.connect(this.masterGain),this.sfxGain.connect(this.masterGain),this.sfxGain.connect(this.reverbNode),this.reverbNode.connect(e),e.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.applyVolumes(),this._preloadSfx(),this.currentTrackKey){const i=this.currentTrackKey;this.currentTrackKey=null,this.playMusic(i)}}catch{}}_buildCathedralImpulse(t,e){const i=this.ctx.sampleRate,n=Math.floor(i*t),s=this.ctx.createBuffer(2,n,i);for(let o=0;o<2;o++){const l=s.getChannelData(o);for(let c=0;c<n;c++){const h=Math.pow(1-c/n,e);l[c]=(Math.random()*2-1)*h*.55}}const r=this.ctx.createConvolver();return r.buffer=s,r}async _preloadSfx(){if(this.ctx)for(const[t,e]of Object.entries(ic))try{const i=await fetch(Qi(e));if(!i.ok)continue;const n=await i.arrayBuffer();this.sfxBuffers[t]=await this.ctx.decodeAudioData(n)}catch{}}applyVolumes(){const t=this.state.data.settings,e=t.muted;this.masterGain&&this.ctx&&(this.masterGain.gain.setTargetAtTime(e?0:1,this.ctx.currentTime,.05),this.musicGain.gain.setTargetAtTime(e?0:t.musicVolume,this.ctx.currentTime,.08),this.sfxGain.gain.setTargetAtTime(e?0:t.sfxVolume,this.ctx.currentTime,.04));for(const[i,n]of Object.entries(this.trackElements))i===this.currentTrackKey?n.volume=e?0:Math.min(1,t.musicVolume):n.volume=0}playMusic(t){if(!zr[t]||this.currentTrackKey===t||(this.currentTrackKey=t,!this.unlocked))return;const e=this.state.data.settings,i=e.muted?0:Math.min(1,e.musicVolume);for(const[s,r]of Object.entries(this.trackElements))s!==t&&this._fadeElement(r,0,500,!0);let n=this.trackElements[t];n||(n=new Audio,n.crossOrigin="anonymous",n.src=Qi(zr[t]),n.loop=!0,n.preload="auto",n.volume=0,this.trackElements[t]=n),n.play().catch(()=>{}),this._fadeElement(n,i,650,!1)}_fadeElement(t,e,i,n){const s=t.volume,r=performance.now(),o=l=>{const c=Math.min(1,(l-r)/i);t.volume=Math.max(0,Math.min(1,s+(e-s)*c)),c<1?requestAnimationFrame(o):n&&e<=.001&&t.pause()};requestAnimationFrame(o)}playSfx(t,{volume:e=.85,rate:i=1}={}){if(!this.unlocked||!this.ctx||this.state.data.settings.muted)return;const n=this.sfxBuffers[t];if(n){const s=this.ctx.createBufferSource(),r=this.ctx.createGain();s.buffer=n,s.playbackRate.value=i,r.gain.value=e,s.connect(r),r.connect(this.sfxGain),s.start();return}this.playTone(t==="impact"?110:660,.16,t==="impact"?"sawtooth":"triangle",e*.28)}playTone(t,e=.22,i="triangle",n=.22){if(!this.unlocked||!this.ctx||this.state.data.settings.muted)return;const s=this.ctx.currentTime,r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type=i,r.frequency.setValueAtTime(t,s),o.gain.setValueAtTime(.001,s),o.gain.exponentialRampToValueAtTime(Math.max(.002,n),s+.015),o.gain.exponentialRampToValueAtTime(8e-4,s+e),r.connect(o),o.connect(this.sfxGain),r.start(s),r.stop(s+e+.02)}playOrganNote(t,e=.65,i=.8){if(!this.unlocked||!this.ctx||this.state.data.settings.muted)return;const n=this.ctx.currentTime,s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(Math.min(5400,t*7.5),n),s.frequency.exponentialRampToValueAtTime(Math.max(700,t*2.8),n+e);const r=this.ctx.createGain();r.gain.setValueAtTime(.001,n),r.gain.linearRampToValueAtTime(.26*i,n+.028),r.gain.setTargetAtTime(.18*i,n+.12,.16),r.gain.exponentialRampToValueAtTime(8e-4,n+e),s.connect(r),r.connect(this.sfxGain);const o=[{mult:.5,type:"triangle",gain:.55},{mult:1,type:"sawtooth",gain:.45},{mult:2,type:"triangle",gain:.32},{mult:3,type:"sine",gain:.14}];for(const l of o){const c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type=l.type,c.frequency.setValueAtTime(t*l.mult,n),c.detune.value=(Math.random()-.5)*6,h.gain.value=l.gain,c.connect(h),h.connect(s),c.start(n),c.stop(n+e+.04)}}playComboChime(t){const e=[293.66,349.23,440,466.16,587.33,698.46,880,1174.66],i=e[Math.min(e.length-1,Math.max(0,t%e.length))];this.playSfx("chime",{volume:.55,rate:.92+Math.min(.6,t*.04)}),this.playTone(i,.24,"sine",.16)}playErrorBuzz(){this.playSfx("impact",{volume:.55,rate:.72}),this.playTone(98,.28,"sawtooth",.2),this.playTone(104,.28,"sawtooth",.16)}playHeartbeat(t=.6){if(!this.unlocked||!this.ctx||this.state.data.settings.muted)return;const e=this.ctx.currentTime,i=(n,s)=>{const r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(76,e+n),r.frequency.exponentialRampToValueAtTime(34,e+n+.14),o.gain.setValueAtTime(.001,e+n),o.gain.linearRampToValueAtTime(s*t,e+n+.02),o.gain.exponentialRampToValueAtTime(.001,e+n+.18),r.connect(o),o.connect(this.sfxGain),r.start(e+n),r.stop(e+n+.2)};i(0,.42),i(.19,.27)}async playVoiceClip(t,e="taunt"){if(this.hostPulse=1,!this.unlocked||!this.ctx||this.state.data.settings.muted)return!1;try{let i=this.voiceBuffers[t];if(!i){const r=await fetch(Qi(t));if(!r.ok)return this.triggerHostWhisper(e),!1;const o=await r.arrayBuffer();i=await this.ctx.decodeAudioData(o),this.voiceBuffers[t]=i}if(this.activeVoiceSrc)try{this.activeVoiceSrc.stop()}catch{}const n=this.ctx.createBufferSource(),s=this.ctx.createGain();return n.buffer=i,s.gain.value=1.15,n.connect(s),s.connect(this.voiceAnalyser||this.sfxGain),n.onended=()=>{this.activeVoiceSrc===n&&(this.activeVoiceSrc=null)},this.activeVoiceSrc=n,n.start(),!0}catch{return this.triggerHostWhisper(e),!1}}getVoiceEnergy(){if(!this.activeVoiceSrc||!this.voiceAnalyser||!this.voiceData)return 0;this.voiceAnalyser.getByteFrequencyData(this.voiceData);let t=0;for(let e=0;e<this.voiceData.length;e++)t+=this.voiceData[e];return Math.min(1,t/(this.voiceData.length*145))}triggerHostWhisper(t="taunt"){this.hostPulse=1,!(!this.unlocked||!this.ctx||this.state.data.settings.muted)&&(t==="clear"||t==="intro"?this.playSfx("portal",{volume:.45,rate:t==="clear"?1.15:.92}):t==="danger"?this.playSfx("bell",{volume:.55,rate:.85}):this.playSfx("whisper",{volume:.36,rate:.94+Math.random()*.12}))}tick(t){this.hostPulse=Math.max(0,this.hostPulse-t*1.4)}}const sc={foyer:["Welcome back to the seventh invitation. The other six guests never left.","Four seals guard my attic Eye. Pick a doorway — they all enjoy screaming.","My stained glass remembers your pulse. Choose a wing before the candles laugh.","Touch any mirror portal. Every hallway bends faster than your reflexes."],chaseStart:["HOLD ONTO YOUR SKULL! The corridor shifts at full throttle!","Shatter the cyan wards to steal extra seconds. Dodge the gold pendulums!","My oil-slick sentinels love a moving target!"],chaseHit:["HAH! That pendulum took a souvenir off your aura!","Sloppy footwork, guest! The floor demands faster ankles!","Clumsy! Even my headless butler corners smoother than that!"],chaseParry:["Crisp parry — fine, take your stolen seconds!","Shattered my ward?! Impressive hands, mortal.","Keep chaining those shards and the house might actually respect you."],combo:["Overdrive rising! Even the chandeliers are sweating!","Delicious speed! The seventh seat grows warmer!","Unstoppable streak! Let us see if your nerves survive Phase Two!","Oh, NOW you are playing my kind of game!"],mistake:["Wrong move! Hear the obsidian crack beneath your boots?","Tsk, tsk. The manor feeds on hesitation and sloppy math.","That hurt to watch. Try using the brain behind your eyes!","Delicious blunder! My skeletons are taking notes."],escapeStart:["SEAL SHATTERED! RUN!! THE HOLLOW REAPER IS LOOSE IN THE HALLS!","ALARM! Sprint back to the Grand Eye Portal before my wraith collects your shadow!","SHIFT+DASH! SPACE+FLASH! Do NOT look behind you!"],escapeCaught:["CAUGHT! The Reaper sends you back to the breach. Run faster!","Too slow! The corridors swallow tourists who stop sprinting!"],victory:["IMPOSSIBLE! All six seals broken and the Seventh Vault bows open. The Manor crowns a new master."]};class ac{constructor(t,e){this.state=t,this.audio=e,this.mirrorEl=document.getElementById("host-mirror"),this.lineEl=document.getElementById("host-line"),this.tagEl=document.getElementById("host-tag"),this.waveEl=document.getElementById("host-wave"),this.fmvOverlay=document.getElementById("fmv-overlay"),this.fmvVideo=document.getElementById("fmv-video"),this.fmvTitle=document.getElementById("fmv-title"),this.fmvSub=document.getElementById("fmv-sub"),this.fmvTag=document.getElementById("fmv-tag"),this.fmvSkipBtn=document.getElementById("btn-skip-fmv"),this.hideTimer=null,this.speakTime=0,this.speakDuration=0,this._fmvResolve=null,this._fmvTimeout=null,this.lastCategoryAt={},this.voiceMap={},this._loadVoiceManifest(),this.fmvSkipBtn&&this.fmvSkipBtn.addEventListener("click",()=>this.skipFmv())}async _loadVoiceManifest(){try{const t=await fetch("./assets/voice/manifest.json");if(!t.ok)return;const e=await t.json();e&&typeof e=="object"&&e.lines&&(this.voiceMap=e.lines)}catch{}}_normalizeLineKey(t){return String(t||"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim().slice(0,72)}say(t,{mood:e="taunt",tag:i="UNCLE VORATH",duration:n=4.8,silent:s=!1,voiceId:r=null}={}){if(!(!this.mirrorEl||!this.lineEl)){if(!this.state.data.settings.subtitles){this.mirrorEl.classList.remove("visible");return}if(this.mirrorEl.dataset.mood=e,this.tagEl&&(this.tagEl.textContent=i),this.lineEl.textContent=t,this.mirrorEl.classList.add("visible"),this.speakTime=0,this.speakDuration=Math.min(n+1.5,Math.max(2,t.length*.052)),!s){const o=this._normalizeLineKey(t),l=r&&this.voiceMap[r]||this.voiceMap[o];l&&l.file?(l.duration&&(this.speakDuration=l.duration,n=Math.max(n,l.duration+.7)),this.audio.playVoiceClip(ec(l.file),e)):this.audio.triggerHostWhisper(e)}clearTimeout(this.hideTimer),this.hideTimer=setTimeout(()=>{this.mirrorEl.classList.remove("visible")},n*1e3)}}taunt(t,{cooldown:e=3.5,mood:i="taunt",duration:n=3.9}={}){const s=performance.now()/1e3;if(this.lastCategoryAt[t]&&s-this.lastCategoryAt[t]<e)return;this.lastCategoryAt[t]=s;const r=sc[t];if(!r||!r.length)return;const o=r[Math.floor(Math.random()*r.length)];this.say(o,{mood:i,duration:n})}playFmvBeat({videoUrl:t,tag:e="APPARITION VISION",title:i,subtitle:n,durationMs:s=2600,accent:r="#00F0FF"}){return!this.state.data.settings.fmvOverlays||!this.fmvOverlay||!this.fmvVideo?Promise.resolve():(this.skipFmv(),new Promise(o=>{this._fmvResolve=o,this.fmvOverlay.style.setProperty("--fmv-accent",r),this.fmvTag&&(this.fmvTag.textContent=e),this.fmvTitle&&(this.fmvTitle.textContent=i),this.fmvSub&&(this.fmvSub.textContent=n||"");const l=Qi(t);this.fmvVideo.crossOrigin="anonymous",this.fmvVideo.getAttribute("src")!==l&&this.fmvVideo.setAttribute("src",l),this.fmvVideo.currentTime=0,this.fmvVideo.muted=!0,this.fmvVideo.play().catch(()=>{}),this.fmvOverlay.classList.add("active"),this.audio.playSfx("portal",{volume:.42}),this._fmvTimeout=setTimeout(()=>{this.skipFmv()},s)}))}isFmvActive(){return!!(this.fmvOverlay&&this.fmvOverlay.classList.contains("active"))}skipFmv(){if(clearTimeout(this._fmvTimeout),this._fmvTimeout=null,this.fmvOverlay&&this.fmvOverlay.classList.remove("active"),this.fmvVideo)try{this.fmvVideo.pause()}catch{}if(this._fmvResolve){const t=this._fmvResolve;this._fmvResolve=null,t()}}tick(t){if(!this.mirrorEl||!this.waveEl)return;const e=this.audio.getVoiceEnergy?this.audio.getVoiceEnergy():0;if(e>.02||this.speakDuration>0&&this.speakTime<this.speakDuration){this.speakTime+=t;const i=performance.now()*.014,n=Math.sin(Math.min(1,this.speakTime/Math.max(.5,this.speakDuration))*Math.PI),s=(.32+.68*Math.abs(Math.sin(i)*Math.cos(i*.63)))*n+this.audio.hostPulse*.3,r=Math.min(1,e>.02?.25+e*.95:s);this.mirrorEl.style.setProperty("--vorath-energy",r.toFixed(3));const o=this.waveEl.children;for(let l=0;l<o.length;l++){const c=e>.02&&this.audio.voiceData?this.audio.voiceData[l*3%this.audio.voiceData.length]/255:Math.abs(Math.sin(i*1.3+l*.85)),h=16+Math.round(80*Math.max(r*.45,c));o[l].style.height=`${Math.min(98,h)}%`}}else this.mirrorEl.style.setProperty("--vorath-energy","0.12")}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const pr="174",rc=0,Hr=1,oc=2,tl=1,lc=2,yi=3,Ni=0,ze=1,fe=2,bi=0,xn=1,di=2,Gr=3,Vr=4,cc=5,$i=100,hc=101,dc=102,uc=103,fc=104,pc=200,mc=201,gc=202,vc=203,Ea=204,ba=205,_c=206,xc=207,Mc=208,yc=209,Sc=210,Ec=211,bc=212,wc=213,Tc=214,wa=0,Ta=1,Aa=2,Sn=3,Ra=4,Ca=5,Pa=6,La=7,el=0,Ac=1,Rc=2,Ui=0,il=1,nl=2,sl=3,mr=4,al=5,rl=6,ol=7,ll=300,En=301,bn=302,Da=303,Ia=304,Bs=306,Fa=1e3,Zi=1001,Ua=1002,oi=1003,Cc=1004,ss=1005,ke=1006,Ws=1007,Ji=1008,Ai=1009,cl=1010,hl=1011,qn=1012,gr=1013,tn=1014,Si=1015,wi=1016,vr=1017,_r=1018,wn=1020,dl=35902,ul=1021,fl=1022,ri=1023,pl=1024,ml=1025,Mn=1026,Tn=1027,gl=1028,xr=1029,vl=1030,Mr=1031,yr=1033,Cs=33776,Ps=33777,Ls=33778,Ds=33779,Na=35840,Oa=35841,Ba=35842,ka=35843,za=36196,Ha=37492,Ga=37496,Va=37808,Wa=37809,Xa=37810,Ya=37811,qa=37812,Ka=37813,$a=37814,ja=37815,Za=37816,Ja=37817,Qa=37818,tr=37819,er=37820,ir=37821,Is=36492,nr=36494,sr=36495,_l=36283,ar=36284,rr=36285,or=36286,Pc=3200,Lc=3201,xl=0,Dc=1,Fi="",De="srgb",An="srgb-linear",Us="linear",se="srgb",nn=7680,Wr=519,Ic=512,Fc=513,Uc=514,Ml=515,Nc=516,Oc=517,Bc=518,kc=519,Xr=35044,Yr="300 es",Ei=2e3,Ns=2001;class Pn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,r=n.length;s<r;s++)n[s].call(this,t);t.target=null}}}const Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xs=Math.PI/180,lr=180/Math.PI;function Zn(){const a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pe[a&255]+Pe[a>>8&255]+Pe[a>>16&255]+Pe[a>>24&255]+"-"+Pe[t&255]+Pe[t>>8&255]+"-"+Pe[t>>16&15|64]+Pe[t>>24&255]+"-"+Pe[e&63|128]+Pe[e>>8&255]+"-"+Pe[e>>16&255]+Pe[e>>24&255]+Pe[i&255]+Pe[i>>8&255]+Pe[i>>16&255]+Pe[i>>24&255]).toLowerCase()}function Ht(a,t,e){return Math.max(t,Math.min(e,a))}function zc(a,t){return(a%t+t)%t}function Ys(a,t,e){return(1-e)*a+e*t}function On(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function Be(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}class Ct{constructor(t=0,e=0){Ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ht(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*n+t.x,this.y=s*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ot{constructor(t,e,i,n,s,r,o,l,c){Ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,o,l,c)}set(t,e,i,n,s,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],g=i[8],v=n[0],m=n[3],f=n[6],S=n[1],b=n[4],_=n[7],C=n[2],R=n[5],A=n[8];return s[0]=r*v+o*S+l*C,s[3]=r*m+o*b+l*R,s[6]=r*f+o*_+l*A,s[1]=c*v+h*S+d*C,s[4]=c*m+h*b+d*R,s[7]=c*f+h*_+d*A,s[2]=u*v+p*S+g*C,s[5]=u*m+p*b+g*R,s[8]=u*f+p*_+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-i*s*h+i*o*l+n*s*c-n*r*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*r-o*c,u=o*l-h*s,p=c*s-r*l,g=e*d+i*u+n*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=d*v,t[1]=(n*c-h*i)*v,t[2]=(o*i-n*r)*v,t[3]=u*v,t[4]=(h*e-n*l)*v,t[5]=(n*s-o*e)*v,t[6]=p*v,t[7]=(i*l-c*e)*v,t[8]=(r*e-i*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-n*c,n*l,-n*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(qs.makeScale(t,e)),this}rotate(t){return this.premultiply(qs.makeRotation(-t)),this}translate(t,e){return this.premultiply(qs.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const qs=new Ot;function yl(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function Kn(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function Hc(){const a=Kn("canvas");return a.style.display="block",a}const qr={};function Yi(a){a in qr||(qr[a]=!0,console.warn(a))}function Gc(a,t,e){return new Promise(function(i,n){function s(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:n();break;case a.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function Vc(a){const t=a.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Wc(a){const t=a.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Kr=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$r=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xc(){const a={enabled:!0,workingColorSpace:An,spaces:{},convert:function(n,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===se&&(n.r=Ti(n.r),n.g=Ti(n.g),n.b=Ti(n.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===se&&(n.r=yn(n.r),n.g=yn(n.g),n.b=yn(n.b))),n},fromWorkingColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},toWorkingColorSpace:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Fi?Us:this.spaces[n].transfer},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,r){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return a.define({[An]:{primaries:t,whitePoint:i,transfer:Us,toXYZ:Kr,fromXYZ:$r,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:t,whitePoint:i,transfer:se,toXYZ:Kr,fromXYZ:$r,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:De}}}),a}const $t=Xc();function Ti(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function yn(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let sn;class Yc{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{sn===void 0&&(sn=Kn("canvas")),sn.width=t.width,sn.height=t.height;const i=sn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=sn}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Kn("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let r=0;r<s.length;r++)s[r]=Ti(s[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ti(e[i]/255)*255):e[i]=Ti(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let qc=0;class Sr{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qc++}),this.uuid=Zn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?s.push(Ks(n[r].image)):s.push(Ks(n[r]))}else s=Ks(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function Ks(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Yc.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Kc=0;class Re extends Pn{constructor(t=Re.DEFAULT_IMAGE,e=Re.DEFAULT_MAPPING,i=Zi,n=Zi,s=ke,r=Ji,o=ri,l=Ai,c=Re.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kc++}),this.uuid=Zn(),this.name="",this.source=new Sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ll)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fa:t.x=t.x-Math.floor(t.x);break;case Zi:t.x=t.x<0?0:1;break;case Ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fa:t.y=t.y-Math.floor(t.y);break;case Zi:t.y=t.y<0?0:1;break;case Ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Re.DEFAULT_IMAGE=null;Re.DEFAULT_MAPPING=ll;Re.DEFAULT_ANISOTROPY=1;class ae{constructor(t=0,e=0,i=0,n=1){ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*s,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*s,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*s,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,_=(p+1)/2,C=(f+1)/2,R=(h+u)/4,A=(d+v)/4,L=(g+m)/4;return b>_&&b>C?b<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(b),n=R/i,s=A/i):_>C?_<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(_),i=R/n,s=L/n):C<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(C),i=A/s,n=L/s),this.set(i,n,s,e),this}let S=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(d-v)/S,this.z=(u-h)/S,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this.w=Ht(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this.w=Ht(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $c extends Pn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Re(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new Sr(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class li extends $c{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Sl extends Re{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=oi,this.minFilter=oi,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class jc extends Re{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=oi,this.minFilter=oi,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jn{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,r,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3];const u=s[r+0],p=s[r+1],g=s[r+2],v=s[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(d!==v||l!==u||c!==p||h!==g){let m=1-o;const f=l*u+c*p+h*g+d*v,S=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){const C=Math.sqrt(b),R=Math.atan2(C,f*S);m=Math.sin(m*R)/C,o=Math.sin(o*R)/C}const _=o*S;if(l=l*m+u*_,c=c*m+p*_,h=h*m+g*_,d=d*m+v*_,m===1-o){const C=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=C,c*=C,h*=C,d*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,s,r){const o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=s[r],u=s[r+1],p=s[r+2],g=s[r+3];return t[e]=o*g+h*d+l*p-c*u,t[e+1]=l*g+h*u+c*d-o*p,t[e+2]=c*g+h*p+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(s/2),u=l(i/2),p=l(n/2),g=l(s/2);switch(r){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(r-n)*p}else if(i>o&&i>d){const p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(n+r)/p,this._z=(s+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-i-d);this._w=(s-c)/p,this._x=(n+r)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+d-i-o);this._w=(r-n)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ht(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+r*o+n*c-s*l,this._y=n*h+r*l+s*o-i*c,this._z=s*h+r*c+i*l-n*o,this._w=r*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,s=this._z,r=this._w;let o=r*t._w+i*t._x+n*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=n,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*i+e*this._x,this._y=p*n+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=r*d+this._w*u,this._x=i*d+this._x*u,this._y=n*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,i=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jr.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jr.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,r=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*r,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*r,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*n-o*i),h=2*(o*e-s*n),d=2*(s*i-r*e);return this.x=e+l*c+r*d-o*h,this.y=i+l*h+o*c-s*d,this.z=n+l*d+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ht(this.x,t.x,e.x),this.y=Ht(this.y,t.y,e.y),this.z=Ht(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ht(this.x,t,e),this.y=Ht(this.y,t,e),this.z=Ht(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,r=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*r-i*l,this.z=i*o-n*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return $s.copy(this).projectOnVector(t),this.sub($s)}reflect(t){return this.sub($s.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ht(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $s=new P,jr=new Jn;class Qn{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,ii):ii.fromBufferAttribute(s,r),ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),as.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),as.copy(i.boundingBox)),as.applyMatrix4(t.matrixWorld),this.union(as)}const n=t.children;for(let s=0,r=n.length;s<r;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bn),rs.subVectors(this.max,Bn),an.subVectors(t.a,Bn),rn.subVectors(t.b,Bn),on.subVectors(t.c,Bn),Ri.subVectors(rn,an),Ci.subVectors(on,rn),ki.subVectors(an,on);let e=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-ki.z,ki.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,ki.z,0,-ki.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-ki.y,ki.x,0];return!js(e,an,rn,on,rs)||(e=[1,0,0,0,1,0,0,0,1],!js(e,an,rn,on,rs))?!1:(os.crossVectors(Ri,Ci),e=[os.x,os.y,os.z],js(e,an,rn,on,rs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const gi=[new P,new P,new P,new P,new P,new P,new P,new P],ii=new P,as=new Qn,an=new P,rn=new P,on=new P,Ri=new P,Ci=new P,ki=new P,Bn=new P,rs=new P,os=new P,zi=new P;function js(a,t,e,i,n){for(let s=0,r=a.length-3;s<=r;s+=3){zi.fromArray(a,s);const o=n.x*Math.abs(zi.x)+n.y*Math.abs(zi.y)+n.z*Math.abs(zi.z),l=t.dot(zi),c=e.dot(zi),h=i.dot(zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Zc=new Qn,kn=new P,Zs=new P;class ks{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Zc.setFromPoints(t).getCenter(i);let n=0;for(let s=0,r=t.length;s<r;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kn.subVectors(t,this.center);const e=kn.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(kn,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zs.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kn.copy(t.center).add(Zs)),this.expandByPoint(kn.copy(t.center).sub(Zs))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const vi=new P,Js=new P,ls=new P,Pi=new P,Qs=new P,cs=new P,ta=new P;class Er{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vi.copy(this.origin).addScaledVector(this.direction,e),vi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Js.copy(t).add(e).multiplyScalar(.5),ls.copy(e).sub(t).normalize(),Pi.copy(this.origin).sub(Js);const s=t.distanceTo(e)*.5,r=-this.direction.dot(ls),o=Pi.dot(this.direction),l=-Pi.dot(ls),c=Pi.lengthSq(),h=Math.abs(1-r*r);let d,u,p,g;if(h>0)if(d=r*l-o,u=r*o-l,g=s*h,d>=0)if(u>=-g)if(u<=g){const v=1/h;d*=v,u*=v,p=d*(d+r*u+2*o)+u*(r*d+u+2*l)+c}else u=s,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-r*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(r*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=r>0?-s:s,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Js).addScaledVector(ls,u),p}intersectSphere(t,e){vi.subVectors(t.center,this.origin);const i=vi.dot(this.direction),n=vi.dot(vi)-i*i,s=t.radius*t.radius;if(n>s)return null;const r=Math.sqrt(s-n),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),i>r||s>n||((s>i||isNaN(i))&&(i=s),(r<n||isNaN(n))&&(n=r),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,vi)!==null}intersectTriangle(t,e,i,n,s){Qs.subVectors(e,t),cs.subVectors(i,t),ta.crossVectors(Qs,cs);let r=this.direction.dot(ta),o;if(r>0){if(n)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Pi.subVectors(this.origin,t);const l=o*this.direction.dot(cs.crossVectors(Pi,cs));if(l<0)return null;const c=o*this.direction.dot(Qs.cross(Pi));if(c<0||l+c>r)return null;const h=-o*Pi.dot(ta);return h<0?null:this.at(h/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class de{constructor(t,e,i,n,s,r,o,l,c,h,d,u,p,g,v,m){de.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,o,l,c,h,d,u,p,g,v,m)}set(t,e,i,n,s,r,o,l,c,h,d,u,p,g,v,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=n,f[1]=s,f[5]=r,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new de().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/ln.setFromMatrixColumn(t,0).length(),s=1/ln.setFromMatrixColumn(t,1).length(),r=1/ln.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const u=r*h,p=r*d,g=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+g*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=g+p*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*h,p=l*d,g=c*h,v=c*d;e[0]=u+v*o,e[4]=g*o-p,e[8]=r*c,e[1]=r*d,e[5]=r*h,e[9]=-o,e[2]=p*o-g,e[6]=v+u*o,e[10]=r*l}else if(t.order==="ZXY"){const u=l*h,p=l*d,g=c*h,v=c*d;e[0]=u-v*o,e[4]=-r*d,e[8]=g+p*o,e[1]=p+g*o,e[5]=r*h,e[9]=v-u*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const u=r*h,p=r*d,g=o*h,v=o*d;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,p=r*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-u*d,e[8]=g*d+p,e[1]=d,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*d+g,e[10]=u-v*d}else if(t.order==="XZY"){const u=r*l,p=r*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=r*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jc,t,Qc)}lookAt(t,e,i){const n=this.elements;return Ge.subVectors(t,e),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),Li.crossVectors(i,Ge),Li.lengthSq()===0&&(Math.abs(i.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),Li.crossVectors(i,Ge)),Li.normalize(),hs.crossVectors(Ge,Li),n[0]=Li.x,n[4]=hs.x,n[8]=Ge.x,n[1]=Li.y,n[5]=hs.y,n[9]=Ge.y,n[2]=Li.z,n[6]=hs.z,n[10]=Ge.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],g=i[2],v=i[6],m=i[10],f=i[14],S=i[3],b=i[7],_=i[11],C=i[15],R=n[0],A=n[4],L=n[8],w=n[12],M=n[1],D=n[5],F=n[9],N=n[13],V=n[2],W=n[6],Y=n[10],j=n[14],X=n[3],nt=n[7],at=n[11],pt=n[15];return s[0]=r*R+o*M+l*V+c*X,s[4]=r*A+o*D+l*W+c*nt,s[8]=r*L+o*F+l*Y+c*at,s[12]=r*w+o*N+l*j+c*pt,s[1]=h*R+d*M+u*V+p*X,s[5]=h*A+d*D+u*W+p*nt,s[9]=h*L+d*F+u*Y+p*at,s[13]=h*w+d*N+u*j+p*pt,s[2]=g*R+v*M+m*V+f*X,s[6]=g*A+v*D+m*W+f*nt,s[10]=g*L+v*F+m*Y+f*at,s[14]=g*w+v*N+m*j+f*pt,s[3]=S*R+b*M+_*V+C*X,s[7]=S*A+b*D+_*W+C*nt,s[11]=S*L+b*F+_*Y+C*at,s[15]=S*w+b*N+_*j+C*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],g=t[3],v=t[7],m=t[11],f=t[15];return g*(+s*l*d-n*c*d-s*o*u+i*c*u+n*o*p-i*l*p)+v*(+e*l*p-e*c*u+s*r*u-n*r*p+n*c*h-s*l*h)+m*(+e*c*d-e*o*p-s*r*d+i*r*p+s*o*h-i*c*h)+f*(-n*o*h-e*l*d+e*o*u+n*r*d-i*r*u+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],g=t[12],v=t[13],m=t[14],f=t[15],S=d*m*c-v*u*c+v*l*p-o*m*p-d*l*f+o*u*f,b=g*u*c-h*m*c-g*l*p+r*m*p+h*l*f-r*u*f,_=h*v*c-g*d*c+g*o*p-r*v*p-h*o*f+r*d*f,C=g*d*l-h*v*l-g*o*u+r*v*u+h*o*m-r*d*m,R=e*S+i*b+n*_+s*C;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/R;return t[0]=S*A,t[1]=(v*u*s-d*m*s-v*n*p+i*m*p+d*n*f-i*u*f)*A,t[2]=(o*m*s-v*l*s+v*n*c-i*m*c-o*n*f+i*l*f)*A,t[3]=(d*l*s-o*u*s-d*n*c+i*u*c+o*n*p-i*l*p)*A,t[4]=b*A,t[5]=(h*m*s-g*u*s+g*n*p-e*m*p-h*n*f+e*u*f)*A,t[6]=(g*l*s-r*m*s-g*n*c+e*m*c+r*n*f-e*l*f)*A,t[7]=(r*u*s-h*l*s+h*n*c-e*u*c-r*n*p+e*l*p)*A,t[8]=_*A,t[9]=(g*d*s-h*v*s-g*i*p+e*v*p+h*i*f-e*d*f)*A,t[10]=(r*v*s-g*o*s+g*i*c-e*v*c-r*i*f+e*o*f)*A,t[11]=(h*o*s-r*d*s-h*i*c+e*d*c+r*i*p-e*o*p)*A,t[12]=C*A,t[13]=(h*v*n-g*d*n+g*i*u-e*v*u-h*i*m+e*d*m)*A,t[14]=(g*o*n-r*v*n-g*i*l+e*v*l+r*i*m-e*o*m)*A,t[15]=(r*d*n-h*o*n+h*i*l-e*d*l-r*i*u+e*o*u)*A,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,r=t.x,o=t.y,l=t.z,c=s*r,h=s*o;return this.set(c*r+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*r,0,c*l-n*o,h*l+n*r,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,r){return this.set(1,i,s,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,r=e._y,o=e._z,l=e._w,c=s+s,h=r+r,d=o+o,u=s*c,p=s*h,g=s*d,v=r*h,m=r*d,f=o*d,S=l*c,b=l*h,_=l*d,C=i.x,R=i.y,A=i.z;return n[0]=(1-(v+f))*C,n[1]=(p+_)*C,n[2]=(g-b)*C,n[3]=0,n[4]=(p-_)*R,n[5]=(1-(u+f))*R,n[6]=(m+S)*R,n[7]=0,n[8]=(g+b)*A,n[9]=(m-S)*A,n[10]=(1-(u+v))*A,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let s=ln.set(n[0],n[1],n[2]).length();const r=ln.set(n[4],n[5],n[6]).length(),o=ln.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],ni.copy(this);const c=1/s,h=1/r,d=1/o;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=d,ni.elements[9]*=d,ni.elements[10]*=d,e.setFromRotationMatrix(ni),i.x=s,i.y=r,i.z=o,this}makePerspective(t,e,i,n,s,r,o=Ei){const l=this.elements,c=2*s/(e-t),h=2*s/(i-n),d=(e+t)/(e-t),u=(i+n)/(i-n);let p,g;if(o===Ei)p=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(o===Ns)p=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,r,o=Ei){const l=this.elements,c=1/(e-t),h=1/(i-n),d=1/(r-s),u=(e+t)*c,p=(i+n)*h;let g,v;if(o===Ei)g=(r+s)*d,v=-2*d;else if(o===Ns)g=s*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const ln=new P,ni=new de,Jc=new P(0,0,0),Qc=new P(1,1,1),Li=new P,hs=new P,Ge=new P,Zr=new de,Jr=new Jn;class ui{constructor(t=0,e=0,i=0,n=ui.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],r=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ht(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ht(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Zr.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zr,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jr.setFromEuler(this),this.setFromQuaternion(Jr,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ui.DEFAULT_ORDER="XYZ";class br{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let th=0;const Qr=new P,cn=new Jn,_i=new de,ds=new P,zn=new P,eh=new P,ih=new Jn,to=new P(1,0,0),eo=new P(0,1,0),io=new P(0,0,1),no={type:"added"},nh={type:"removed"},hn={type:"childadded",child:null},ea={type:"childremoved",child:null};class Ne extends Pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:th++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ne.DEFAULT_UP.clone();const t=new P,e=new ui,i=new Jn,n=new P(1,1,1);function s(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new de},normalMatrix:{value:new Ot}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Ne.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cn.setFromAxisAngle(t,e),this.quaternion.multiply(cn),this}rotateOnWorldAxis(t,e){return cn.setFromAxisAngle(t,e),this.quaternion.premultiply(cn),this}rotateX(t){return this.rotateOnAxis(to,t)}rotateY(t){return this.rotateOnAxis(eo,t)}rotateZ(t){return this.rotateOnAxis(io,t)}translateOnAxis(t,e){return Qr.copy(t).applyQuaternion(this.quaternion),this.position.add(Qr.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(to,t)}translateY(t){return this.translateOnAxis(eo,t)}translateZ(t){return this.translateOnAxis(io,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ds.copy(t):ds.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),zn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(zn,ds,this.up):_i.lookAt(ds,zn,this.up),this.quaternion.setFromRotationMatrix(_i),n&&(_i.extractRotation(n.matrixWorld),cn.setFromRotationMatrix(_i),this.quaternion.premultiply(cn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(no),hn.child=t,this.dispatchEvent(hn),hn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nh),ea.child=t,this.dispatchEvent(ea),ea.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(no),hn.child=t,this.dispatchEvent(hn),hn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zn,t,eh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zn,ih,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),p=r(t.animations),g=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=n,i;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}Ne.DEFAULT_UP=new P(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const si=new P,xi=new P,ia=new P,Mi=new P,dn=new P,un=new P,so=new P,na=new P,sa=new P,aa=new P,ra=new ae,oa=new ae,la=new ae;class ai{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),si.subVectors(t,e),n.cross(si);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){si.subVectors(n,e),xi.subVectors(i,e),ia.subVectors(t,e);const r=si.dot(si),o=si.dot(xi),l=si.dot(ia),c=xi.dot(xi),h=xi.dot(ia),d=r*c-o*o;if(d===0)return s.set(0,0,0),null;const u=1/d,p=(c*l-o*h)*u,g=(r*h-o*l)*u;return s.set(1-p-g,g,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,i,n,s,r,o,l){return this.getBarycoord(t,e,i,n,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Mi.x),l.addScaledVector(r,Mi.y),l.addScaledVector(o,Mi.z),l)}static getInterpolatedAttribute(t,e,i,n,s,r){return ra.setScalar(0),oa.setScalar(0),la.setScalar(0),ra.fromBufferAttribute(t,e),oa.fromBufferAttribute(t,i),la.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(ra,s.x),r.addScaledVector(oa,s.y),r.addScaledVector(la,s.z),r}static isFrontFacing(t,e,i,n){return si.subVectors(i,e),xi.subVectors(t,e),si.cross(xi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),si.cross(xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ai.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ai.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return ai.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return ai.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ai.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,s=this.c;let r,o;dn.subVectors(n,i),un.subVectors(s,i),na.subVectors(t,i);const l=dn.dot(na),c=un.dot(na);if(l<=0&&c<=0)return e.copy(i);sa.subVectors(t,n);const h=dn.dot(sa),d=un.dot(sa);if(h>=0&&d<=h)return e.copy(n);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(i).addScaledVector(dn,r);aa.subVectors(t,s);const p=dn.dot(aa),g=un.dot(aa);if(g>=0&&p<=g)return e.copy(s);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(un,o);const m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return so.subVectors(s,n),o=(d-h)/(d-h+(p-g)),e.copy(n).addScaledVector(so,o);const f=1/(m+v+u);return r=v*f,o=u*f,e.copy(i).addScaledVector(dn,r).addScaledVector(un,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const El={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},us={h:0,s:0,l:0};function ca(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}class Mt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=$t.workingColorSpace){return this.r=t,this.g=e,this.b=i,$t.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=$t.workingColorSpace){if(t=zc(t,1),e=Ht(e,0,1),i=Ht(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,r=2*i-s;this.r=ca(r,s,t+1/3),this.g=ca(r,s,t),this.b=ca(r,s,t-1/3)}return $t.toWorkingColorSpace(this,n),this}setStyle(t,e=De){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=n[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){const i=El[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}copyLinearToSRGB(t){return this.r=yn(t.r),this.g=yn(t.g),this.b=yn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return $t.fromWorkingColorSpace(Le.copy(this),t),Math.round(Ht(Le.r*255,0,255))*65536+Math.round(Ht(Le.g*255,0,255))*256+Math.round(Ht(Le.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.fromWorkingColorSpace(Le.copy(this),e);const i=Le.r,n=Le.g,s=Le.b,r=Math.max(i,n,s),o=Math.min(i,n,s);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const d=r-o;switch(c=h<=.5?d/(r+o):d/(2-r-o),r){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.fromWorkingColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=De){$t.fromWorkingColorSpace(Le.copy(this),t);const e=Le.r,i=Le.g,n=Le.b;return t!==De?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(us);const i=Ys(Di.h,us.h,e),n=Ys(Di.s,us.s,e),s=Ys(Di.l,us.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Le=new Mt;Mt.NAMES=El;let sh=0;class Ln extends Pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sh++}),this.uuid=Zn(),this.name="",this.type="Material",this.blending=xn,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ea,this.blendDst=ba,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=Sn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nn,this.stencilZFail=nn,this.stencilZPass=nn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==xn&&(i.blending=this.blending),this.side!==Ni&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ea&&(i.blendSrc=this.blendSrc),this.blendDst!==ba&&(i.blendDst=this.blendDst),this.blendEquation!==$i&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Sn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wr&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==nn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==nn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==nn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(e){const s=n(t.textures),r=n(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ht extends Ln{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=el,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const xe=new P,fs=new Ct;let ah=0;class Qe{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ah++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Xr,this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)fs.fromBufferAttribute(this,e),fs.applyMatrix3(t),this.setXY(e,fs.x,fs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=On(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Be(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=On(e,this.array)),e}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=On(e,this.array)),e}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=On(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=On(e,this.array)),e}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),i=Be(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),i=Be(i,this.array),n=Be(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),i=Be(i,this.array),n=Be(n,this.array),s=Be(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xr&&(t.usage=this.usage),t}}class bl extends Qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class wl extends Qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class re extends Qe{constructor(t,e,i){super(new Float32Array(t),e,i)}}let rh=0;const Ze=new de,ha=new Ne,fn=new P,Ve=new Qn,Hn=new Qn,we=new P;class Ie extends Pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rh++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yl(t)?wl:bl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ot().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,i){return Ze.makeTranslation(t,e,i),this.applyMatrix4(Ze),this}scale(t,e,i){return Ze.makeScale(t,e,i),this.applyMatrix4(Ze),this}lookAt(t){return ha.lookAt(t),ha.updateMatrix(),this.applyMatrix4(ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fn).negate(),this.translate(fn.x,fn.y,fn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new re(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const s=e[i];Ve.setFromBufferAttribute(s),this.morphTargetsRelative?(we.addVectors(this.boundingBox.min,Ve.min),this.boundingBox.expandByPoint(we),we.addVectors(this.boundingBox.max,Ve.max),this.boundingBox.expandByPoint(we)):(this.boundingBox.expandByPoint(Ve.min),this.boundingBox.expandByPoint(Ve.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ks);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const i=this.boundingSphere.center;if(Ve.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const o=e[s];Hn.setFromBufferAttribute(o),this.morphTargetsRelative?(we.addVectors(Ve.min,Hn.min),Ve.expandByPoint(we),we.addVectors(Ve.max,Hn.max),Ve.expandByPoint(we)):(Ve.expandByPoint(Hn.min),Ve.expandByPoint(Hn.max))}Ve.getCenter(i);let n=0;for(let s=0,r=t.count;s<r;s++)we.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(we));if(e)for(let s=0,r=e.length;s<r;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)we.fromBufferAttribute(o,c),l&&(fn.fromBufferAttribute(t,c),we.add(fn)),n=Math.max(n,i.distanceToSquared(we))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<i.count;L++)o[L]=new P,l[L]=new P;const c=new P,h=new P,d=new P,u=new Ct,p=new Ct,g=new Ct,v=new P,m=new P;function f(L,w,M){c.fromBufferAttribute(i,L),h.fromBufferAttribute(i,w),d.fromBufferAttribute(i,M),u.fromBufferAttribute(s,L),p.fromBufferAttribute(s,w),g.fromBufferAttribute(s,M),h.sub(c),d.sub(c),p.sub(u),g.sub(u);const D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(D),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(D),o[L].add(v),o[w].add(v),o[M].add(v),l[L].add(m),l[w].add(m),l[M].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let L=0,w=S.length;L<w;++L){const M=S[L],D=M.start,F=M.count;for(let N=D,V=D+F;N<V;N+=3)f(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const b=new P,_=new P,C=new P,R=new P;function A(L){C.fromBufferAttribute(n,L),R.copy(C);const w=o[L];b.copy(w),b.sub(C.multiplyScalar(C.dot(w))).normalize(),_.crossVectors(R,w);const D=_.dot(l[L])<0?-1:1;r.setXYZW(L,b.x,b.y,b.z,D)}for(let L=0,w=S.length;L<w;++L){const M=S[L],D=M.start,F=M.count;for(let N=D,V=D+F;N<V;N+=3)A(t.getX(N+0)),A(t.getX(N+1)),A(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const n=new P,s=new P,r=new P,o=new P,l=new P,c=new P,h=new P,d=new P;if(t)for(let u=0,p=t.count;u<p;u+=3){const g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);n.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),h.subVectors(r,s),d.subVectors(n,s),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)n.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,s),d.subVectors(n,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)we.fromBufferAttribute(t,e),we.normalize(),t.setXYZ(e,we.x,we.y,we.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let f=0;f<h;f++)u[g++]=c[p++]}return new Qe(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ie,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=t(l,i);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],p=t(u,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ao=new de,Hi=new Er,ps=new ks,ro=new P,ms=new P,gs=new P,vs=new P,da=new P,_s=new P,oo=new P,xs=new P;class B extends Ne{constructor(t=new Ie,e=new ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(s&&o){_s.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],d=s[l];h!==0&&(da.fromBufferAttribute(d,t),r?_s.addScaledVector(da,h):_s.addScaledVector(da.sub(e),h))}e.add(_s)}return e}raycast(t,e){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ps.copy(i.boundingSphere),ps.applyMatrix4(s),Hi.copy(t.ray).recast(t.near),!(ps.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(ps,ro)===null||Hi.origin.distanceToSquared(ro)>(t.far-t.near)**2))&&(ao.copy(s).invert(),Hi.copy(t.ray).applyMatrix4(ao),!(i.boundingBox!==null&&Hi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,i){let n;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const m=u[g],f=r[m.materialIndex],S=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=S,C=b;_<C;_+=3){const R=o.getX(_),A=o.getX(_+1),L=o.getX(_+2);n=Ms(this,f,t,i,c,h,d,R,A,L),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const S=o.getX(m),b=o.getX(m+1),_=o.getX(m+2);n=Ms(this,r,t,i,c,h,d,S,b,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const m=u[g],f=r[m.materialIndex],S=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=S,C=b;_<C;_+=3){const R=_,A=_+1,L=_+2;n=Ms(this,f,t,i,c,h,d,R,A,L),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const S=m,b=m+1,_=m+2;n=Ms(this,r,t,i,c,h,d,S,b,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function oh(a,t,e,i,n,s,r,o){let l;if(t.side===ze?l=i.intersectTriangle(r,s,n,!0,o):l=i.intersectTriangle(n,s,r,t.side===Ni,o),l===null)return null;xs.copy(o),xs.applyMatrix4(a.matrixWorld);const c=e.ray.origin.distanceTo(xs);return c<e.near||c>e.far?null:{distance:c,point:xs.clone(),object:a}}function Ms(a,t,e,i,n,s,r,o,l,c){a.getVertexPosition(o,ms),a.getVertexPosition(l,gs),a.getVertexPosition(c,vs);const h=oh(a,t,e,i,ms,gs,vs,oo);if(h){const d=new P;ai.getBarycoord(oo,ms,gs,vs,d),n&&(h.uv=ai.getInterpolatedAttribute(n,o,l,c,d,new Ct)),s&&(h.uv1=ai.getInterpolatedAttribute(s,o,l,c,d,new Ct)),r&&(h.normal=ai.getInterpolatedAttribute(r,o,l,c,d,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new P,materialIndex:0};ai.getNormal(ms,gs,vs,u.normal),h.face=u,h.barycoord=d}return h}class At extends Ie{constructor(t=1,e=1,i=1,n=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:r};const o=this;n=Math.floor(n),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],d=[];let u=0,p=0;g("z","y","x",-1,-1,i,e,t,r,s,0),g("z","y","x",1,-1,i,e,-t,r,s,1),g("x","z","y",1,1,t,i,e,n,r,2),g("x","z","y",1,-1,t,i,-e,n,r,3),g("x","y","z",1,-1,t,e,i,n,s,4),g("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(d,2));function g(v,m,f,S,b,_,C,R,A,L,w){const M=_/A,D=C/L,F=_/2,N=C/2,V=R/2,W=A+1,Y=L+1;let j=0,X=0;const nt=new P;for(let at=0;at<Y;at++){const pt=at*D-N;for(let Ut=0;Ut<W;Ut++){const Yt=Ut*M-F;nt[v]=Yt*S,nt[m]=pt*b,nt[f]=V,c.push(nt.x,nt.y,nt.z),nt[v]=0,nt[m]=0,nt[f]=R>0?1:-1,h.push(nt.x,nt.y,nt.z),d.push(Ut/A),d.push(1-at/L),j+=1}}for(let at=0;at<L;at++)for(let pt=0;pt<A;pt++){const Ut=u+pt+W*at,Yt=u+pt+W*(at+1),K=u+(pt+1)+W*(at+1),it=u+(pt+1)+W*at;l.push(Ut,Yt,it),l.push(Yt,K,it),X+=6}o.addGroup(p,X,w),p+=X,u+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new At(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Rn(a){const t={};for(const e in a){t[e]={};for(const i in a[e]){const n=a[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Ue(a){const t={};for(let e=0;e<a.length;e++){const i=Rn(a[e]);for(const n in i)t[n]=i[n]}return t}function lh(a){const t=[];for(let e=0;e<a.length;e++)t.push(a[e].clone());return t}function Tl(a){const t=a.getRenderTarget();return t===null?a.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const $n={clone:Rn,merge:Ue};var ch=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Me extends Ln{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ch,this.fragmentShader=hh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rn(t.uniforms),this.uniformsGroups=lh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Al extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ii=new P,lo=new Ct,co=new Ct;class We extends Al{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Xs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(Xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z)}getViewSize(t,e){return this.getViewBounds(t,lo,co),e.subVectors(co,lo)}setViewOffset(t,e,i,n,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Xs*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*n/l,e-=r.offsetY*i/c,n*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const pn=-90,mn=1;class dh extends Ne{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new We(pn,mn,t,e);n.layers=this.layers,this.add(n);const s=new We(pn,mn,t,e);s.layers=this.layers,this.add(s);const r=new We(pn,mn,t,e);r.layers=this.layers,this.add(r);const o=new We(pn,mn,t,e);o.layers=this.layers,this.add(o);const l=new We(pn,mn,t,e);l.layers=this.layers,this.add(l);const c=new We(pn,mn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,s,r,o,l]=e;for(const c of e)this.remove(c);if(t===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ns)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,r),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Rl extends Re{constructor(t,e,i,n,s,r,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:En,super(t,e,i,n,s,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class uh extends li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Rl(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ke}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new At(5,5,5),s=new Me({name:"CubemapFromEquirect",uniforms:Rn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ze,blending:bi});s.uniforms.tEquirect.value=e;const r=new B(n,s),o=e.minFilter;return e.minFilter===Ji&&(e.minFilter=ke),new dh(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,n){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(s)}}class Jt extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fh={type:"move"};class ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fh)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Jt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Ye{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Mt(t),this.density=e}clone(){return new Ye(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ph extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const fa=new P,mh=new P,gh=new Ot;class qi{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=fa.subVectors(i,e).cross(mh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(fa),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||gh.getNormalMatrix(t),n=this.coplanarPoint(fa).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gi=new ks,ys=new P;class wr{constructor(t=new qi,e=new qi,i=new qi,n=new qi,s=new qi,r=new qi){this.planes=[t,e,i,n,s,r]}set(t,e,i,n,s,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ei){const i=this.planes,n=t.elements,s=n[0],r=n[1],o=n[2],l=n[3],c=n[4],h=n[5],d=n[6],u=n[7],p=n[8],g=n[9],v=n[10],m=n[11],f=n[12],S=n[13],b=n[14],_=n[15];if(i[0].setComponents(l-s,u-c,m-p,_-f).normalize(),i[1].setComponents(l+s,u+c,m+p,_+f).normalize(),i[2].setComponents(l+r,u+h,m+g,_+S).normalize(),i[3].setComponents(l-r,u-h,m-g,_-S).normalize(),i[4].setComponents(l-o,u-d,m-v,_-b).normalize(),e===Ei)i[5].setComponents(l+o,u+d,m+v,_+b).normalize();else if(e===Ns)i[5].setComponents(o,d,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(ys.x=n.normal.x>0?t.max.x:t.min.x,ys.y=n.normal.y>0?t.max.y:t.min.y,ys.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ys)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Cl extends Ln{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ho=new de,cr=new Er,Ss=new ks,Es=new P;class vh extends Ne{constructor(t=new Ie,e=new Cl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ss.copy(i.boundingSphere),Ss.applyMatrix4(n),Ss.radius+=s,t.ray.intersectsSphere(Ss)===!1)return;ho.copy(n).invert(),cr.copy(t.ray).applyMatrix4(ho);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const u=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let g=u,v=p;g<v;g++){const m=c.getX(g);Es.fromBufferAttribute(d,m),uo(Es,m,l,n,t,e,this)}}else{const u=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let g=u,v=p;g<v;g++)Es.fromBufferAttribute(d,g),uo(Es,g,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function uo(a,t,e,i,n,s,r){const o=cr.distanceSqToPoint(a);if(o<e){const l=new P;cr.closestPointToPoint(a,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class _h extends Re{constructor(t,e,i,n,s,r,o,l,c){super(t,e,i,n,s,r,o,l,c),this.isVideoTexture=!0,this.minFilter=r!==void 0?r:ke,this.magFilter=s!==void 0?s:ke,this.generateMipmaps=!1;const h=this;function d(){h.needsUpdate=!0,t.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in t&&t.requestVideoFrameCallback(d)}clone(){return new this.constructor(this.image).copy(this)}update(){const t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}class xh extends Re{constructor(t,e,i,n,s,r,o,l,c){super(t,e,i,n,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Pl extends Re{constructor(t,e,i,n,s,r,o,l,c,h=Mn){if(h!==Mn&&h!==Tn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Mn&&(i=tn),i===void 0&&h===Tn&&(i=wn),super(null,n,s,r,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:oi,this.minFilter=l!==void 0?l:oi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class jn extends Ie{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const s=[],r=[],o=[],l=[],c=new P,h=new Ct;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const p=i+d/e*n;c.x=t*Math.cos(p),c.y=t*Math.sin(p),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[u]/t+1)/2,h.y=(r[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(o,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class le extends Ie{constructor(t=1,e=1,i=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const h=[],d=[],u=[],p=[];let g=0;const v=[],m=i/2;let f=0;S(),r===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new re(d,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(p,2));function S(){const _=new P,C=new P;let R=0;const A=(e-t)/i;for(let L=0;L<=s;L++){const w=[],M=L/s,D=M*(e-t)+t;for(let F=0;F<=n;F++){const N=F/n,V=N*l+o,W=Math.sin(V),Y=Math.cos(V);C.x=D*W,C.y=-M*i+m,C.z=D*Y,d.push(C.x,C.y,C.z),_.set(W,A,Y).normalize(),u.push(_.x,_.y,_.z),p.push(N,1-M),w.push(g++)}v.push(w)}for(let L=0;L<n;L++)for(let w=0;w<s;w++){const M=v[w][L],D=v[w+1][L],F=v[w+1][L+1],N=v[w][L+1];(t>0||w!==0)&&(h.push(M,D,N),R+=3),(e>0||w!==s-1)&&(h.push(D,F,N),R+=3)}c.addGroup(f,R,0),f+=R}function b(_){const C=g,R=new Ct,A=new P;let L=0;const w=_===!0?t:e,M=_===!0?1:-1;for(let F=1;F<=n;F++)d.push(0,m*M,0),u.push(0,M,0),p.push(.5,.5),g++;const D=g;for(let F=0;F<=n;F++){const V=F/n*l+o,W=Math.cos(V),Y=Math.sin(V);A.x=w*Y,A.y=m*M,A.z=w*W,d.push(A.x,A.y,A.z),u.push(0,M,0),R.x=W*.5+.5,R.y=Y*.5*M+.5,p.push(R.x,R.y),g++}for(let F=0;F<n;F++){const N=C+F,V=D+F;_===!0?h.push(V,V+1,N):h.push(V+1,V,N),L+=3}c.addGroup(f,L,_===!0?1:2),f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new le(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Je extends le{constructor(t=1,e=1,i=32,n=1,s=!1,r=0,o=Math.PI*2){super(0,t,e,i,n,s,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(t){return new Je(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Dn extends Ie{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const s=[],r=[];o(n),c(i),h(),this.setAttribute("position",new re(s,3)),this.setAttribute("normal",new re(s.slice(),3)),this.setAttribute("uv",new re(r,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const b=new P,_=new P,C=new P;for(let R=0;R<e.length;R+=3)p(e[R+0],b),p(e[R+1],_),p(e[R+2],C),l(b,_,C,S)}function l(S,b,_,C){const R=C+1,A=[];for(let L=0;L<=R;L++){A[L]=[];const w=S.clone().lerp(_,L/R),M=b.clone().lerp(_,L/R),D=R-L;for(let F=0;F<=D;F++)F===0&&L===R?A[L][F]=w:A[L][F]=w.clone().lerp(M,F/D)}for(let L=0;L<R;L++)for(let w=0;w<2*(R-L)-1;w++){const M=Math.floor(w/2);w%2===0?(u(A[L][M+1]),u(A[L+1][M]),u(A[L][M])):(u(A[L][M+1]),u(A[L+1][M+1]),u(A[L+1][M]))}}function c(S){const b=new P;for(let _=0;_<s.length;_+=3)b.x=s[_+0],b.y=s[_+1],b.z=s[_+2],b.normalize().multiplyScalar(S),s[_+0]=b.x,s[_+1]=b.y,s[_+2]=b.z}function h(){const S=new P;for(let b=0;b<s.length;b+=3){S.x=s[b+0],S.y=s[b+1],S.z=s[b+2];const _=m(S)/2/Math.PI+.5,C=f(S)/Math.PI+.5;r.push(_,1-C)}g(),d()}function d(){for(let S=0;S<r.length;S+=6){const b=r[S+0],_=r[S+2],C=r[S+4],R=Math.max(b,_,C),A=Math.min(b,_,C);R>.9&&A<.1&&(b<.2&&(r[S+0]+=1),_<.2&&(r[S+2]+=1),C<.2&&(r[S+4]+=1))}}function u(S){s.push(S.x,S.y,S.z)}function p(S,b){const _=S*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function g(){const S=new P,b=new P,_=new P,C=new P,R=new Ct,A=new Ct,L=new Ct;for(let w=0,M=0;w<s.length;w+=9,M+=6){S.set(s[w+0],s[w+1],s[w+2]),b.set(s[w+3],s[w+4],s[w+5]),_.set(s[w+6],s[w+7],s[w+8]),R.set(r[M+0],r[M+1]),A.set(r[M+2],r[M+3]),L.set(r[M+4],r[M+5]),C.copy(S).add(b).add(_).divideScalar(3);const D=m(C);v(R,M+0,S,D),v(A,M+2,b,D),v(L,M+4,_,D)}}function v(S,b,_,C){C<0&&S.x===1&&(r[b]=S.x-1),_.x===0&&_.z===0&&(r[b]=C/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function f(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dn(t.vertices,t.indices,t.radius,t.details)}}class ts extends Dn{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ts(t.radius,t.detail)}}class Tr extends Dn{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Tr(t.radius,t.detail)}}class Te extends Dn{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Te(t.radius,t.detail)}}class ye extends Ie{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const s=t/2,r=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=t/o,u=e/l,p=[],g=[],v=[],m=[];for(let f=0;f<h;f++){const S=f*u-r;for(let b=0;b<c;b++){const _=b*d-s;g.push(_,-S,0),v.push(0,0,1),m.push(b/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let S=0;S<o;S++){const b=S+c*f,_=S+c*(f+1),C=S+1+c*(f+1),R=S+1+c*f;p.push(b,_,R),p.push(_,C,R)}this.setIndex(p),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(v,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ye(t.width,t.height,t.widthSegments,t.heightSegments)}}class ci extends Ie{constructor(t=.5,e=1,i=32,n=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:r},i=Math.max(3,i),n=Math.max(1,n);const o=[],l=[],c=[],h=[];let d=t;const u=(e-t)/n,p=new P,g=new Ct;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){const f=s+m/i*r;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let v=0;v<n;v++){const m=v*(i+1);for(let f=0;f<i;f++){const S=f+m,b=S,_=S+i+1,C=S+i+2,R=S+1;o.push(b,_,R),o.push(_,C,R)}}this.setIndex(o),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ci(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class In extends Ie{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const h=[],d=new P,u=new P,p=[],g=[],v=[],m=[];for(let f=0;f<=i;f++){const S=[],b=f/i;let _=0;f===0&&r===0?_=.5/e:f===i&&l===Math.PI&&(_=-.5/e);for(let C=0;C<=e;C++){const R=C/e;d.x=-t*Math.cos(n+R*s)*Math.sin(r+b*o),d.y=t*Math.cos(r+b*o),d.z=t*Math.sin(n+R*s)*Math.sin(r+b*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(R+_,1-b),S.push(c++)}h.push(S)}for(let f=0;f<i;f++)for(let S=0;S<e;S++){const b=h[f][S+1],_=h[f][S],C=h[f+1][S],R=h[f+1][S+1];(f!==0||r>0)&&p.push(b,_,R),(f!==i-1||l<Math.PI)&&p.push(_,C,R)}this.setIndex(p),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(v,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new In(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ar extends Dn{constructor(t=1,e=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],n=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,n,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ar(t.radius,t.detail)}}class Zt extends Ie{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);const r=[],o=[],l=[],c=[],h=new P,d=new P,u=new P;for(let p=0;p<=i;p++)for(let g=0;g<=n;g++){const v=g/n*s,m=p/i*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/n),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=n;g++){const v=(n+1)*p+g-1,m=(n+1)*(p-1)+g-1,f=(n+1)*(p-1)+g,S=(n+1)*p+g;r.push(v,m,S),r.push(m,f,S)}this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zt(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Mh extends Me{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class zt extends Ln{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xl,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class yh extends Ln{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Sh extends Ln{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const fo={enabled:!1,files:{},add:function(a,t){this.enabled!==!1&&(this.files[a]=t)},get:function(a){if(this.enabled!==!1)return this.files[a]},remove:function(a){delete this.files[a]},clear:function(){this.files={}}};class Eh{constructor(t,e,i){const n=this;let s=!1,r=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,s===!1&&n.onStart!==void 0&&n.onStart(h,r,o),s=!0},this.itemEnd=function(h){r++,n.onProgress!==void 0&&n.onProgress(h,r,o),r===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}}const bh=new Eh;class Rr{constructor(t){this.manager=t!==void 0?t:bh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Rr.DEFAULT_MATERIAL_NAME="__DEFAULT";class wh extends Rr{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,r=fo.get(t);if(r!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(r),s.manager.itemEnd(t)},0),r;const o=Kn("img");function l(){h(),fo.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(d){h(),n&&n(d),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(t),o.src=t,o}}class Th extends Rr{constructor(t){super(t)}load(t,e,i,n){const s=new Re,r=new wh(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},i,n),s}}class Ll extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const pa=new de,po=new P,mo=new P;class Ah{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;po.setFromMatrixPosition(t.matrixWorld),e.position.copy(po),mo.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mo),e.updateMatrixWorld(),pa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(pa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const go=new de,Gn=new P,ma=new P;class Rh extends Ah{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ct(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,n=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Gn.setFromMatrixPosition(t.matrixWorld),i.position.copy(Gn),ma.copy(i.position),ma.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(ma),i.updateMatrixWorld(),n.makeTranslation(-Gn.x,-Gn.y,-Gn.z),go.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(go)}}class te extends Ll{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Rh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Dl extends Al{constructor(t=-1,e=1,i=1,n=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-t,r=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class fi extends Ll{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Ch extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class Ph{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=vo(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=vo();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function vo(){return performance.now()}const _o=new de;class Lh{constructor(t,e,i=0,n=1/0){this.ray=new Er(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return _o.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_o),this}intersectObject(t,e=!0,i=[]){return hr(t,this,i,e),i.sort(xo),i}intersectObjects(t,e=!0,i=[]){for(let n=0,s=t.length;n<s;n++)hr(t[n],this,i,e);return i.sort(xo),i}}function xo(a,t){return a.distance-t.distance}function hr(a,t,e,i){let n=!0;if(a.layers.test(t.layers)&&a.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const s=a.children;for(let r=0,o=s.length;r<o;r++)hr(s[r],t,e,!0)}}function Mo(a,t,e,i){const n=Dh(i);switch(e){case ul:return a*t;case pl:return a*t;case ml:return a*t*2;case gl:return a*t/n.components*n.byteLength;case xr:return a*t/n.components*n.byteLength;case vl:return a*t*2/n.components*n.byteLength;case Mr:return a*t*2/n.components*n.byteLength;case fl:return a*t*3/n.components*n.byteLength;case ri:return a*t*4/n.components*n.byteLength;case yr:return a*t*4/n.components*n.byteLength;case Cs:case Ps:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case Ls:case Ds:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Oa:case ka:return Math.max(a,16)*Math.max(t,8)/4;case Na:case Ba:return Math.max(a,8)*Math.max(t,8)/2;case za:case Ha:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case Ga:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Va:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Wa:return Math.floor((a+4)/5)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((a+4)/5)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((a+5)/6)*Math.floor((t+4)/5)*16;case qa:return Math.floor((a+5)/6)*Math.floor((t+5)/6)*16;case Ka:return Math.floor((a+7)/8)*Math.floor((t+4)/5)*16;case $a:return Math.floor((a+7)/8)*Math.floor((t+5)/6)*16;case ja:return Math.floor((a+7)/8)*Math.floor((t+7)/8)*16;case Za:return Math.floor((a+9)/10)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((a+9)/10)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((a+9)/10)*Math.floor((t+7)/8)*16;case tr:return Math.floor((a+9)/10)*Math.floor((t+9)/10)*16;case er:return Math.floor((a+11)/12)*Math.floor((t+9)/10)*16;case ir:return Math.floor((a+11)/12)*Math.floor((t+11)/12)*16;case Is:case nr:case sr:return Math.ceil(a/4)*Math.ceil(t/4)*16;case _l:case ar:return Math.ceil(a/4)*Math.ceil(t/4)*8;case rr:case or:return Math.ceil(a/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dh(a){switch(a){case Ai:case cl:return{byteLength:1,components:1};case qn:case hl:case wi:return{byteLength:2,components:1};case vr:case _r:return{byteLength:2,components:4};case tn:case gr:case Si:return{byteLength:4,components:1};case dl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pr);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Il(){let a=null,t=!1,e=null,i=null;function n(s,r){e(s,r),i=a.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=a.requestAnimationFrame(n),t=!0)},stop:function(){a.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){a=s}}}function Ih(a){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=a.createBuffer();a.bindBuffer(l,u),a.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=a.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=a.HALF_FLOAT:p=a.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=a.SHORT;else if(c instanceof Uint32Array)p=a.UNSIGNED_INT;else if(c instanceof Int32Array)p=a.INT;else if(c instanceof Int8Array)p=a.BYTE;else if(c instanceof Uint8Array)p=a.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const h=l.array,d=l.updateRanges;if(a.bindBuffer(c,o),d.length===0)a.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){const g=d[u],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){const v=d[p];a.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(a.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:s,update:r}}var Fh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uh=`#ifdef USE_ALPHAHASH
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
#endif`,Nh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Oh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zh=`#ifdef USE_AOMAP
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
#endif`,Hh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gh=`#ifdef USE_BATCHING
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
#endif`,Vh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qh=`#ifdef USE_IRIDESCENCE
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
#endif`,Kh=`#ifdef USE_BUMPMAP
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
#endif`,$h=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,td=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ed=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,id=`#if defined( USE_COLOR_ALPHA )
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
#endif`,nd=`#define PI 3.141592653589793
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
} // validated`,sd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ad=`vec3 transformedNormal = objectNormal;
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
#endif`,rd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,od=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ld=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hd="gl_FragColor = linearToOutputTexel( gl_FragColor );",dd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ud=`#ifdef USE_ENVMAP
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
#endif`,fd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pd=`#ifdef USE_ENVMAP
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
#endif`,md=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gd=`#ifdef USE_ENVMAP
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
#endif`,vd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_d=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Md=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yd=`#ifdef USE_GRADIENTMAP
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
}`,Sd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ed=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wd=`uniform bool receiveShadow;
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
#endif`,Td=`#ifdef USE_ENVMAP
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
#endif`,Ad=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ld=`PhysicalMaterial material;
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
#endif`,Dd=`struct PhysicalMaterial {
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
}`,Id=`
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
#endif`,Fd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ud=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Od=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vd=`#if defined( USE_POINTS_UV )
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
#endif`,Wd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$d=`#ifdef USE_MORPHTARGETS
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
#endif`,jd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,iu=`#ifdef USE_NORMALMAP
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
#endif`,nu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,su=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,au=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ru=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ou=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,du=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_u=`float getShadowMask() {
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
}`,xu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mu=`#ifdef USE_SKINNING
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
#endif`,yu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Su=`#ifdef USE_SKINNING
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
#endif`,Eu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Au=`#ifdef USE_TRANSMISSION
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
#endif`,Ru=`#ifdef USE_TRANSMISSION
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
#endif`,Cu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Du=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Iu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fu=`uniform sampler2D t2D;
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
}`,Uu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ou=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ku=`#include <common>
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
}`,zu=`#if DEPTH_PACKING == 3200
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
}`,Hu=`#define DISTANCE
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
}`,Gu=`#define DISTANCE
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
}`,Vu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xu=`uniform float scale;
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
}`,Yu=`uniform vec3 diffuse;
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
}`,qu=`#include <common>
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
}`,Ku=`uniform vec3 diffuse;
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
}`,$u=`#define LAMBERT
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
}`,ju=`#define LAMBERT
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
}`,Zu=`#define MATCAP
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
}`,Ju=`#define MATCAP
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
}`,Qu=`#define NORMAL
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
}`,tf=`#define NORMAL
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
}`,ef=`#define PHONG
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
}`,nf=`#define PHONG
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
}`,sf=`#define STANDARD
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
}`,af=`#define STANDARD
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
}`,rf=`#define TOON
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
}`,of=`#define TOON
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
}`,lf=`uniform float size;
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
}`,cf=`uniform vec3 diffuse;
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
}`,hf=`#include <common>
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
}`,df=`uniform vec3 color;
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
}`,uf=`uniform float rotation;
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
}`,ff=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:Fh,alphahash_pars_fragment:Uh,alphamap_fragment:Nh,alphamap_pars_fragment:Oh,alphatest_fragment:Bh,alphatest_pars_fragment:kh,aomap_fragment:zh,aomap_pars_fragment:Hh,batching_pars_vertex:Gh,batching_vertex:Vh,begin_vertex:Wh,beginnormal_vertex:Xh,bsdfs:Yh,iridescence_fragment:qh,bumpmap_pars_fragment:Kh,clipping_planes_fragment:$h,clipping_planes_pars_fragment:jh,clipping_planes_pars_vertex:Zh,clipping_planes_vertex:Jh,color_fragment:Qh,color_pars_fragment:td,color_pars_vertex:ed,color_vertex:id,common:nd,cube_uv_reflection_fragment:sd,defaultnormal_vertex:ad,displacementmap_pars_vertex:rd,displacementmap_vertex:od,emissivemap_fragment:ld,emissivemap_pars_fragment:cd,colorspace_fragment:hd,colorspace_pars_fragment:dd,envmap_fragment:ud,envmap_common_pars_fragment:fd,envmap_pars_fragment:pd,envmap_pars_vertex:md,envmap_physical_pars_fragment:Td,envmap_vertex:gd,fog_vertex:vd,fog_pars_vertex:_d,fog_fragment:xd,fog_pars_fragment:Md,gradientmap_pars_fragment:yd,lightmap_pars_fragment:Sd,lights_lambert_fragment:Ed,lights_lambert_pars_fragment:bd,lights_pars_begin:wd,lights_toon_fragment:Ad,lights_toon_pars_fragment:Rd,lights_phong_fragment:Cd,lights_phong_pars_fragment:Pd,lights_physical_fragment:Ld,lights_physical_pars_fragment:Dd,lights_fragment_begin:Id,lights_fragment_maps:Fd,lights_fragment_end:Ud,logdepthbuf_fragment:Nd,logdepthbuf_pars_fragment:Od,logdepthbuf_pars_vertex:Bd,logdepthbuf_vertex:kd,map_fragment:zd,map_pars_fragment:Hd,map_particle_fragment:Gd,map_particle_pars_fragment:Vd,metalnessmap_fragment:Wd,metalnessmap_pars_fragment:Xd,morphinstance_vertex:Yd,morphcolor_vertex:qd,morphnormal_vertex:Kd,morphtarget_pars_vertex:$d,morphtarget_vertex:jd,normal_fragment_begin:Zd,normal_fragment_maps:Jd,normal_pars_fragment:Qd,normal_pars_vertex:tu,normal_vertex:eu,normalmap_pars_fragment:iu,clearcoat_normal_fragment_begin:nu,clearcoat_normal_fragment_maps:su,clearcoat_pars_fragment:au,iridescence_pars_fragment:ru,opaque_fragment:ou,packing:lu,premultiplied_alpha_fragment:cu,project_vertex:hu,dithering_fragment:du,dithering_pars_fragment:uu,roughnessmap_fragment:fu,roughnessmap_pars_fragment:pu,shadowmap_pars_fragment:mu,shadowmap_pars_vertex:gu,shadowmap_vertex:vu,shadowmask_pars_fragment:_u,skinbase_vertex:xu,skinning_pars_vertex:Mu,skinning_vertex:yu,skinnormal_vertex:Su,specularmap_fragment:Eu,specularmap_pars_fragment:bu,tonemapping_fragment:wu,tonemapping_pars_fragment:Tu,transmission_fragment:Au,transmission_pars_fragment:Ru,uv_pars_fragment:Cu,uv_pars_vertex:Pu,uv_vertex:Lu,worldpos_vertex:Du,background_vert:Iu,background_frag:Fu,backgroundCube_vert:Uu,backgroundCube_frag:Nu,cube_vert:Ou,cube_frag:Bu,depth_vert:ku,depth_frag:zu,distanceRGBA_vert:Hu,distanceRGBA_frag:Gu,equirect_vert:Vu,equirect_frag:Wu,linedashed_vert:Xu,linedashed_frag:Yu,meshbasic_vert:qu,meshbasic_frag:Ku,meshlambert_vert:$u,meshlambert_frag:ju,meshmatcap_vert:Zu,meshmatcap_frag:Ju,meshnormal_vert:Qu,meshnormal_frag:tf,meshphong_vert:ef,meshphong_frag:nf,meshphysical_vert:sf,meshphysical_frag:af,meshtoon_vert:rf,meshtoon_frag:of,points_vert:lf,points_frag:cf,shadow_vert:hf,shadow_frag:df,sprite_vert:uf,sprite_frag:ff},st={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},hi={basic:{uniforms:Ue([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:Ue([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Mt(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:Ue([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:Ue([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:Ue([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new Mt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:Ue([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:Ue([st.points,st.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:Ue([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:Ue([st.common,st.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:Ue([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:Ue([st.sprite,st.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:Ue([st.common,st.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:Ue([st.lights,st.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};hi.physical={uniforms:Ue([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};const bs={r:0,b:0,g:0},Vi=new ui,pf=new de;function mf(a,t,e,i,n,s,r){const o=new Mt(0);let l=s===!0?0:1,c,h,d=null,u=0,p=null;function g(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?e:t).get(_)),_}function v(b){let _=!1;const C=g(b);C===null?f(o,l):C&&C.isColor&&(f(C,1),_=!0);const R=a.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(a.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function m(b,_){const C=g(_);C&&(C.isCubeTexture||C.mapping===Bs)?(h===void 0&&(h=new B(new At(1,1,1),new Me({name:"BackgroundCubeMaterial",uniforms:Rn(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Vi.copy(_.backgroundRotation),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(pf.makeRotationFromEuler(Vi)),h.material.toneMapped=$t.getTransfer(C.colorSpace)!==se,(d!==C||u!==C.version||p!==a.toneMapping)&&(h.material.needsUpdate=!0,d=C,u=C.version,p=a.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new B(new ye(2,2),new Me({name:"BackgroundMaterial",uniforms:Rn(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=$t.getTransfer(C.colorSpace)!==se,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(d!==C||u!==C.version||p!==a.toneMapping)&&(c.material.needsUpdate=!0,d=C,u=C.version,p=a.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function f(b,_){b.getRGB(bs,Tl(a)),i.buffers.color.setClear(bs.r,bs.g,bs.b,_,r)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,_=1){o.set(b),l=_,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,f(o,l)},render:v,addToRenderList:m,dispose:S}}function gf(a,t){const e=a.getParameter(a.MAX_VERTEX_ATTRIBS),i={},n=u(null);let s=n,r=!1;function o(M,D,F,N,V){let W=!1;const Y=d(N,F,D);s!==Y&&(s=Y,c(s.object)),W=p(M,N,F,V),W&&g(M,N,F,V),V!==null&&t.update(V,a.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,_(M,D,F,N),V!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return a.createVertexArray()}function c(M){return a.bindVertexArray(M)}function h(M){return a.deleteVertexArray(M)}function d(M,D,F){const N=F.wireframe===!0;let V=i[M.id];V===void 0&&(V={},i[M.id]=V);let W=V[D.id];W===void 0&&(W={},V[D.id]=W);let Y=W[N];return Y===void 0&&(Y=u(l()),W[N]=Y),Y}function u(M){const D=[],F=[],N=[];for(let V=0;V<e;V++)D[V]=0,F[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:N,object:M,attributes:{},index:null}}function p(M,D,F,N){const V=s.attributes,W=D.attributes;let Y=0;const j=F.getAttributes();for(const X in j)if(j[X].location>=0){const at=V[X];let pt=W[X];if(pt===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(pt=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(pt=M.instanceColor)),at===void 0||at.attribute!==pt||pt&&at.data!==pt.data)return!0;Y++}return s.attributesNum!==Y||s.index!==N}function g(M,D,F,N){const V={},W=D.attributes;let Y=0;const j=F.getAttributes();for(const X in j)if(j[X].location>=0){let at=W[X];at===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(at=M.instanceColor));const pt={};pt.attribute=at,at&&at.data&&(pt.data=at.data),V[X]=pt,Y++}s.attributes=V,s.attributesNum=Y,s.index=N}function v(){const M=s.newAttributes;for(let D=0,F=M.length;D<F;D++)M[D]=0}function m(M){f(M,0)}function f(M,D){const F=s.newAttributes,N=s.enabledAttributes,V=s.attributeDivisors;F[M]=1,N[M]===0&&(a.enableVertexAttribArray(M),N[M]=1),V[M]!==D&&(a.vertexAttribDivisor(M,D),V[M]=D)}function S(){const M=s.newAttributes,D=s.enabledAttributes;for(let F=0,N=D.length;F<N;F++)D[F]!==M[F]&&(a.disableVertexAttribArray(F),D[F]=0)}function b(M,D,F,N,V,W,Y){Y===!0?a.vertexAttribIPointer(M,D,F,V,W):a.vertexAttribPointer(M,D,F,N,V,W)}function _(M,D,F,N){v();const V=N.attributes,W=F.getAttributes(),Y=D.defaultAttributeValues;for(const j in W){const X=W[j];if(X.location>=0){let nt=V[j];if(nt===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(nt=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(nt=M.instanceColor)),nt!==void 0){const at=nt.normalized,pt=nt.itemSize,Ut=t.get(nt);if(Ut===void 0)continue;const Yt=Ut.buffer,K=Ut.type,it=Ut.bytesPerElement,ft=K===a.INT||K===a.UNSIGNED_INT||nt.gpuType===gr;if(nt.isInterleavedBufferAttribute){const rt=nt.data,Et=rt.stride,Qt=nt.offset;if(rt.isInstancedInterleavedBuffer){for(let Lt=0;Lt<X.locationSize;Lt++)f(X.location+Lt,rt.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Lt=0;Lt<X.locationSize;Lt++)m(X.location+Lt);a.bindBuffer(a.ARRAY_BUFFER,Yt);for(let Lt=0;Lt<X.locationSize;Lt++)b(X.location+Lt,pt/X.locationSize,K,at,Et*it,(Qt+pt/X.locationSize*Lt)*it,ft)}else{if(nt.isInstancedBufferAttribute){for(let rt=0;rt<X.locationSize;rt++)f(X.location+rt,nt.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let rt=0;rt<X.locationSize;rt++)m(X.location+rt);a.bindBuffer(a.ARRAY_BUFFER,Yt);for(let rt=0;rt<X.locationSize;rt++)b(X.location+rt,pt/X.locationSize,K,at,pt*it,pt/X.locationSize*rt*it,ft)}}else if(Y!==void 0){const at=Y[j];if(at!==void 0)switch(at.length){case 2:a.vertexAttrib2fv(X.location,at);break;case 3:a.vertexAttrib3fv(X.location,at);break;case 4:a.vertexAttrib4fv(X.location,at);break;default:a.vertexAttrib1fv(X.location,at)}}}}S()}function C(){L();for(const M in i){const D=i[M];for(const F in D){const N=D[F];for(const V in N)h(N[V].object),delete N[V];delete D[F]}delete i[M]}}function R(M){if(i[M.id]===void 0)return;const D=i[M.id];for(const F in D){const N=D[F];for(const V in N)h(N[V].object),delete N[V];delete D[F]}delete i[M.id]}function A(M){for(const D in i){const F=i[D];if(F[M.id]===void 0)continue;const N=F[M.id];for(const V in N)h(N[V].object),delete N[V];delete F[M.id]}}function L(){w(),r=!0,s!==n&&(s=n,c(s.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:L,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function vf(a,t,e){let i;function n(c){i=c}function s(c,h){a.drawArrays(i,c,h),e.update(h,i,1)}function r(c,h,d){d!==0&&(a.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];e.update(p,i,1)}function l(c,h,d,u){if(d===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*u[v];e.update(g,i,1)}}this.setMode=n,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function _f(a,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");n=a.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(A){return!(A!==ri&&i.convert(A)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const L=A===wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Ai&&i.convert(A)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Si&&!L)}function l(A){if(A==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),g=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=a.getParameter(a.MAX_TEXTURE_SIZE),m=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),f=a.getParameter(a.MAX_VERTEX_ATTRIBS),S=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),b=a.getParameter(a.MAX_VARYING_VECTORS),_=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,R=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:C,maxSamples:R}}function xf(a){const t=this;let e=null,i=0,n=!1,s=!1;const r=new qi,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const p=d.length!==0||u||i!==0||n;return n=u,i=d.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,f=a.get(d);if(!n||g===null||g.length===0||s&&!m)s?h(null):c();else{const S=s?0:i,b=S*4;let _=f.clippingState||null;l.value=_,_=h(g,u,b,p);for(let C=0;C!==b;++C)_[C]=e[C];f.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,p,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const f=p+v*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,_=p;b!==v;++b,_+=4)r.copy(d[b]).applyMatrix4(S,o),r.normal.toArray(m,_),m[_+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Mf(a){let t=new WeakMap;function e(r,o){return o===Da?r.mapping=En:o===Ia&&(r.mapping=bn),r}function i(r){if(r&&r.isTexture){const o=r.mapping;if(o===Da||o===Ia)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new uh(l.height);return c.fromEquirectangularTexture(a,r),t.set(r,c),r.addEventListener("dispose",n),e(c.texture,r.mapping)}else return null}}return r}function n(r){const o=r.target;o.removeEventListener("dispose",n);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const _n=4,yo=[.125,.215,.35,.446,.526,.582],ji=20,ga=new Dl,So=new Mt;let va=null,_a=0,xa=0,Ma=!1;const Ki=(1+Math.sqrt(5))/2,gn=1/Ki,Eo=[new P(-Ki,gn,0),new P(Ki,gn,0),new P(-gn,0,Ki),new P(gn,0,Ki),new P(0,Ki,-gn),new P(0,Ki,gn),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],yf=new P;class bo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,s={}){const{size:r=256,position:o=yf}=s;va=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),xa=this._renderer.getActiveMipmapLevel(),Ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,n,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ao(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=To(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(va,_a,xa),this._renderer.xr.enabled=Ma,t.scissorTest=!1,ws(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===En||t.mapping===bn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),va=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),xa=this._renderer.getActiveMipmapLevel(),Ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ke,minFilter:ke,generateMipmaps:!1,type:wi,format:ri,colorSpace:An,depthBuffer:!1},n=wo(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wo(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sf(s)),this._blurMaterial=Ef(s,t,e)}return n}_compileMaterial(t){const e=new B(this._lodPlanes[0],t);this._renderer.compile(e,ga)}_sceneToCubeUV(t,e,i,n,s){const l=new We(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(So),d.toneMapping=Ui,d.autoClear=!1;const g=new ht({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),v=new B(new At,g);let m=!1;const f=t.background;f?f.isColor&&(g.color.copy(f),t.background=null,m=!0):(g.color.copy(So),m=!0);for(let S=0;S<6;S++){const b=S%3;b===0?(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[S],s.y,s.z)):b===1?(l.up.set(0,0,c[S]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[S],s.z)):(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[S]));const _=this._cubeSize;ws(n,b*_,S>2?_:0,_,_),d.setRenderTarget(n),m&&d.render(v,l),d.render(t,l)}v.geometry.dispose(),v.material.dispose(),d.toneMapping=p,d.autoClear=u,t.background=f}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===En||t.mapping===bn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ao()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=To());const s=n?this._cubemapMaterial:this._equirectMaterial,r=new B(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;ws(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,ga)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Eo[(n-s-1)%Eo.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,n,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,n,"latitudinal",s),this._halfBlur(r,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new B(this._lodPlanes[n],c),u=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*ji-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):ji;m>ji&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ji}`);const f=[];let S=0;for(let A=0;A<ji;++A){const L=A/v,w=Math.exp(-L*L/2);f.push(w),A===0?S+=w:A<m&&(S+=2*w)}for(let A=0;A<f.length;A++)f[A]=f[A]/S;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:b}=this;u.dTheta.value=g,u.mipInt.value=b-i;const _=this._sizeLods[n],C=3*_*(n>b-_n?n-b+_n:0),R=4*(this._cubeSize-_);ws(e,C,R,3*_,2*_),l.setRenderTarget(e),l.render(d,ga)}}function Sf(a){const t=[],e=[],i=[];let n=a;const s=a-_n+1+yo.length;for(let r=0;r<s;r++){const o=Math.pow(2,n);e.push(o);let l=1/o;r>a-_n?l=yo[r-a+_n-1]:r===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,v=3,m=2,f=1,S=new Float32Array(v*g*p),b=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let R=0;R<p;R++){const A=R%3*2/3-1,L=R>2?0:-1,w=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];S.set(w,v*g*R),b.set(u,m*g*R);const M=[R,R,R,R,R,R];_.set(M,f*g*R)}const C=new Ie;C.setAttribute("position",new Qe(S,v)),C.setAttribute("uv",new Qe(b,m)),C.setAttribute("faceIndex",new Qe(_,f)),t.push(C),n>_n&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function wo(a,t,e){const i=new li(a,t,e);return i.texture.mapping=Bs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ws(a,t,e,i,n){a.viewport.set(t,e,i,n),a.scissor.set(t,e,i,n)}function Ef(a,t,e){const i=new Float32Array(ji),n=new P(0,1,0);return new Me({name:"SphericalGaussianBlur",defines:{n:ji,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Cr(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function To(){return new Me({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cr(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Ao(){return new Me({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Cr(){return`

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
	`}function bf(a){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Da||l===Ia,h=l===En||l===bn;if(c||h){let d=t.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new bo(a)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&n(p)?(e===null&&(e=new bo(a)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function n(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function wf(a){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=a.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Yi("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Tf(a,t,e,i){const n={},s=new WeakMap;function r(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",r),delete n[u.id];const p=s.get(u);p&&(t.remove(p),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return n[u.id]===!0||(u.addEventListener("dispose",r),n[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const p in u)t.update(u[p],a.ARRAY_BUFFER)}function c(d){const u=[],p=d.index,g=d.attributes.position;let v=0;if(p!==null){const S=p.array;v=p.version;for(let b=0,_=S.length;b<_;b+=3){const C=S[b+0],R=S[b+1],A=S[b+2];u.push(C,R,R,A,A,C)}}else if(g!==void 0){const S=g.array;v=g.version;for(let b=0,_=S.length/3-1;b<_;b+=3){const C=b+0,R=b+1,A=b+2;u.push(C,R,R,A,A,C)}}else return;const m=new(yl(u)?wl:bl)(u,1);m.version=v;const f=s.get(d);f&&t.remove(f),s.set(d,m)}function h(d){const u=s.get(d);if(u){const p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Af(a,t,e){let i;function n(u){i=u}let s,r;function o(u){s=u.type,r=u.bytesPerElement}function l(u,p){a.drawElements(i,p,s,u*r),e.update(p,i,1)}function c(u,p,g){g!==0&&(a.drawElementsInstanced(i,p,s,u*r,g),e.update(p,i,g))}function h(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,i,1)}function d(u,p,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)c(u[f]/r,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,u,0,v,0,g);let f=0;for(let S=0;S<g;S++)f+=p[S]*v[S];e.update(f,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Rf(a){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(e.calls++,r){case a.TRIANGLES:e.triangles+=o*(s/3);break;case a.LINES:e.lines+=o*(s/2);break;case a.LINE_STRIP:e.lines+=o*(s-1);break;case a.LINE_LOOP:e.lines+=o*s;break;case a.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Cf(a,t,e){const i=new WeakMap,n=new ae;function s(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let M=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",M)};var p=M;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let C=o.attributes.position.count*_,R=1;C>t.maxTextureSize&&(R=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const A=new Float32Array(C*R*4*d),L=new Sl(A,C,R,d);L.type=Si,L.needsUpdate=!0;const w=_*4;for(let D=0;D<d;D++){const F=f[D],N=S[D],V=b[D],W=C*R*4*D;for(let Y=0;Y<F.count;Y++){const j=Y*w;g===!0&&(n.fromBufferAttribute(F,Y),A[W+j+0]=n.x,A[W+j+1]=n.y,A[W+j+2]=n.z,A[W+j+3]=0),v===!0&&(n.fromBufferAttribute(N,Y),A[W+j+4]=n.x,A[W+j+5]=n.y,A[W+j+6]=n.z,A[W+j+7]=0),m===!0&&(n.fromBufferAttribute(V,Y),A[W+j+8]=n.x,A[W+j+9]=n.y,A[W+j+10]=n.z,A[W+j+11]=V.itemSize===4?n.w:1)}}u={count:d,texture:L,size:new Ct(C,R)},i.set(o,u),o.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(a,"morphTargetBaseInfluence",v),l.getUniforms().setValue(a,"morphTargetInfluences",c)}l.getUniforms().setValue(a,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(a,"morphTargetsTextureSize",u.size)}return{update:s}}function Pf(a,t,e,i){let n=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,d=t.get(l,h);if(n.get(d)!==c&&(t.update(d),n.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(e.update(l.instanceMatrix,a.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,a.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;n.get(u)!==c&&(u.update(),n.set(u,c))}return d}function r(){n=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}const Fl=new Re,Ro=new Pl(1,1),Ul=new Sl,Nl=new jc,Ol=new Rl,Co=[],Po=[],Lo=new Float32Array(16),Do=new Float32Array(9),Io=new Float32Array(4);function Fn(a,t,e){const i=a[0];if(i<=0||i>0)return a;const n=t*e;let s=Co[n];if(s===void 0&&(s=new Float32Array(n),Co[n]=s),t!==0){i.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=e,a[r].toArray(s,o)}return s}function Ee(a,t){if(a.length!==t.length)return!1;for(let e=0,i=a.length;e<i;e++)if(a[e]!==t[e])return!1;return!0}function be(a,t){for(let e=0,i=t.length;e<i;e++)a[e]=t[e]}function zs(a,t){let e=Po[t];e===void 0&&(e=new Int32Array(t),Po[t]=e);for(let i=0;i!==t;++i)e[i]=a.allocateTextureUnit();return e}function Lf(a,t){const e=this.cache;e[0]!==t&&(a.uniform1f(this.addr,t),e[0]=t)}function Df(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;a.uniform2fv(this.addr,t),be(e,t)}}function If(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;a.uniform3fv(this.addr,t),be(e,t)}}function Ff(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;a.uniform4fv(this.addr,t),be(e,t)}}function Uf(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ee(e,t))return;a.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(Ee(e,i))return;Io.set(i),a.uniformMatrix2fv(this.addr,!1,Io),be(e,i)}}function Nf(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ee(e,t))return;a.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(Ee(e,i))return;Do.set(i),a.uniformMatrix3fv(this.addr,!1,Do),be(e,i)}}function Of(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ee(e,t))return;a.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(Ee(e,i))return;Lo.set(i),a.uniformMatrix4fv(this.addr,!1,Lo),be(e,i)}}function Bf(a,t){const e=this.cache;e[0]!==t&&(a.uniform1i(this.addr,t),e[0]=t)}function kf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;a.uniform2iv(this.addr,t),be(e,t)}}function zf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;a.uniform3iv(this.addr,t),be(e,t)}}function Hf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;a.uniform4iv(this.addr,t),be(e,t)}}function Gf(a,t){const e=this.cache;e[0]!==t&&(a.uniform1ui(this.addr,t),e[0]=t)}function Vf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;a.uniform2uiv(this.addr,t),be(e,t)}}function Wf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;a.uniform3uiv(this.addr,t),be(e,t)}}function Xf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;a.uniform4uiv(this.addr,t),be(e,t)}}function Yf(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let s;this.type===a.SAMPLER_2D_SHADOW?(Ro.compareFunction=Ml,s=Ro):s=Fl,e.setTexture2D(t||s,n)}function qf(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Nl,n)}function Kf(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Ol,n)}function $f(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Ul,n)}function jf(a){switch(a){case 5126:return Lf;case 35664:return Df;case 35665:return If;case 35666:return Ff;case 35674:return Uf;case 35675:return Nf;case 35676:return Of;case 5124:case 35670:return Bf;case 35667:case 35671:return kf;case 35668:case 35672:return zf;case 35669:case 35673:return Hf;case 5125:return Gf;case 36294:return Vf;case 36295:return Wf;case 36296:return Xf;case 35678:case 36198:case 36298:case 36306:case 35682:return Yf;case 35679:case 36299:case 36307:return qf;case 35680:case 36300:case 36308:case 36293:return Kf;case 36289:case 36303:case 36311:case 36292:return $f}}function Zf(a,t){a.uniform1fv(this.addr,t)}function Jf(a,t){const e=Fn(t,this.size,2);a.uniform2fv(this.addr,e)}function Qf(a,t){const e=Fn(t,this.size,3);a.uniform3fv(this.addr,e)}function tp(a,t){const e=Fn(t,this.size,4);a.uniform4fv(this.addr,e)}function ep(a,t){const e=Fn(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,e)}function ip(a,t){const e=Fn(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,e)}function np(a,t){const e=Fn(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,e)}function sp(a,t){a.uniform1iv(this.addr,t)}function ap(a,t){a.uniform2iv(this.addr,t)}function rp(a,t){a.uniform3iv(this.addr,t)}function op(a,t){a.uniform4iv(this.addr,t)}function lp(a,t){a.uniform1uiv(this.addr,t)}function cp(a,t){a.uniform2uiv(this.addr,t)}function hp(a,t){a.uniform3uiv(this.addr,t)}function dp(a,t){a.uniform4uiv(this.addr,t)}function up(a,t,e){const i=this.cache,n=t.length,s=zs(e,n);Ee(i,s)||(a.uniform1iv(this.addr,s),be(i,s));for(let r=0;r!==n;++r)e.setTexture2D(t[r]||Fl,s[r])}function fp(a,t,e){const i=this.cache,n=t.length,s=zs(e,n);Ee(i,s)||(a.uniform1iv(this.addr,s),be(i,s));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||Nl,s[r])}function pp(a,t,e){const i=this.cache,n=t.length,s=zs(e,n);Ee(i,s)||(a.uniform1iv(this.addr,s),be(i,s));for(let r=0;r!==n;++r)e.setTextureCube(t[r]||Ol,s[r])}function mp(a,t,e){const i=this.cache,n=t.length,s=zs(e,n);Ee(i,s)||(a.uniform1iv(this.addr,s),be(i,s));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||Ul,s[r])}function gp(a){switch(a){case 5126:return Zf;case 35664:return Jf;case 35665:return Qf;case 35666:return tp;case 35674:return ep;case 35675:return ip;case 35676:return np;case 5124:case 35670:return sp;case 35667:case 35671:return ap;case 35668:case 35672:return rp;case 35669:case 35673:return op;case 5125:return lp;case 36294:return cp;case 36295:return hp;case 36296:return dp;case 35678:case 36198:case 36298:case 36306:case 35682:return up;case 35679:case 36299:case 36307:return fp;case 35680:case 36300:case 36308:case 36293:return pp;case 36289:case 36303:case 36311:case 36292:return mp}}class vp{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=jf(e.type)}}class _p{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gp(e.type)}}class xp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let s=0,r=n.length;s!==r;++s){const o=n[s];o.setValue(t,e[o.id],i)}}}const ya=/(\w+)(\])?(\[|\.)?/g;function Fo(a,t){a.seq.push(t),a.map[t.id]=t}function Mp(a,t,e){const i=a.name,n=i.length;for(ya.lastIndex=0;;){const s=ya.exec(i),r=ya.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===n){Fo(e,c===void 0?new vp(o,a,t):new _p(o,a,t));break}else{let d=e.map[o];d===void 0&&(d=new xp(o),Fo(e,d)),e=d}}}class Fs{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=t.getActiveUniform(e,n),r=t.getUniformLocation(e,s.name);Mp(s,r,this)}}setValue(t,e,i,n){const s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,r=e.length;s!==r;++s){const o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,s=t.length;n!==s;++n){const r=t[n];r.id in e&&i.push(r)}return i}}function Uo(a,t,e){const i=a.createShader(t);return a.shaderSource(i,e),a.compileShader(i),i}const yp=37297;let Sp=0;function Ep(a,t){const e=a.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=n;r<s;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const No=new Ot;function bp(a){$t._getMatrix(No,$t.workingColorSpace,a);const t=`mat3( ${No.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(a)){case Us:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[t,"LinearTransferOETF"]}}function Oo(a,t,e){const i=a.getShaderParameter(t,a.COMPILE_STATUS),n=a.getShaderInfoLog(t).trim();if(i&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+Ep(a.getShaderSource(t),r)}else return n}function wp(a,t){const e=bp(t);return[`vec4 ${a}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Tp(a,t){let e;switch(t){case il:e="Linear";break;case nl:e="Reinhard";break;case sl:e="Cineon";break;case mr:e="ACESFilmic";break;case rl:e="AgX";break;case ol:e="Neutral";break;case al:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+a+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ts=new P;function Ap(){$t.getLuminanceCoefficients(Ts);const a=Ts.x.toFixed(4),t=Ts.y.toFixed(4),e=Ts.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rp(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wn).join(`
`)}function Cp(a){const t=[];for(const e in a){const i=a[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Pp(a,t){const e={},i=a.getProgramParameter(t,a.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=a.getActiveAttrib(t,n),r=s.name;let o=1;s.type===a.FLOAT_MAT2&&(o=2),s.type===a.FLOAT_MAT3&&(o=3),s.type===a.FLOAT_MAT4&&(o=4),e[r]={type:s.type,location:a.getAttribLocation(t,r),locationSize:o}}return e}function Wn(a){return a!==""}function Bo(a,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ko(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Lp=/^[ \t]*#include +<([\w\d./]+)>/gm;function dr(a){return a.replace(Lp,Ip)}const Dp=new Map;function Ip(a,t){let e=kt[t];if(e===void 0){const i=Dp.get(t);if(i!==void 0)e=kt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return dr(e)}const Fp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zo(a){return a.replace(Fp,Up)}function Up(a,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Ho(a){let t=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?t+=`
#define HIGH_PRECISION`:a.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Np(a){let t="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===tl?t="SHADOWMAP_TYPE_PCF":a.shadowMapType===lc?t="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===yi&&(t="SHADOWMAP_TYPE_VSM"),t}function Op(a){let t="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case En:case bn:t="ENVMAP_TYPE_CUBE";break;case Bs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Bp(a){let t="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case bn:t="ENVMAP_MODE_REFRACTION";break}return t}function kp(a){let t="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case el:t="ENVMAP_BLENDING_MULTIPLY";break;case Ac:t="ENVMAP_BLENDING_MIX";break;case Rc:t="ENVMAP_BLENDING_ADD";break}return t}function zp(a){const t=a.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Hp(a,t,e,i){const n=a.getContext(),s=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=Np(e),c=Op(e),h=Bp(e),d=kp(e),u=zp(e),p=Rp(e),g=Cp(s),v=n.createProgram();let m,f,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Wn).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Wn).join(`
`),f.length>0&&(f+=`
`)):(m=[Ho(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wn).join(`
`),f=[Ho(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?kt.tonemapping_pars_fragment:"",e.toneMapping!==Ui?Tp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,wp("linearToOutputTexel",e.outputColorSpace),Ap(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wn).join(`
`)),r=dr(r),r=Bo(r,e),r=ko(r,e),o=dr(o),o=Bo(o,e),o=ko(o,e),r=zo(r),o=zo(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Yr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const b=S+m+r,_=S+f+o,C=Uo(n,n.VERTEX_SHADER,b),R=Uo(n,n.FRAGMENT_SHADER,_);n.attachShader(v,C),n.attachShader(v,R),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function A(D){if(a.debug.checkShaderErrors){const F=n.getProgramInfoLog(v).trim(),N=n.getShaderInfoLog(C).trim(),V=n.getShaderInfoLog(R).trim();let W=!0,Y=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(W=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(n,v,C,R);else{const j=Oo(n,C,"vertex"),X=Oo(n,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+F+`
`+j+`
`+X)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(N===""||V==="")&&(Y=!1);Y&&(D.diagnostics={runnable:W,programLog:F,vertexShader:{log:N,prefix:m},fragmentShader:{log:V,prefix:f}})}n.deleteShader(C),n.deleteShader(R),L=new Fs(n,v),w=Pp(n,v)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=n.getProgramParameter(v,yp)),M},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sp++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=R,this}let Gp=0;class Vp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Wp(t),e.set(t,i)),i}}class Wp{constructor(t){this.id=Gp++,this.code=t,this.usedTimes=0}}function Xp(a,t,e,i,n,s,r){const o=new br,l=new Vp,c=new Set,h=[],d=n.logarithmicDepthBuffer,u=n.vertexTextures;let p=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,M,D,F,N){const V=F.fog,W=N.geometry,Y=w.isMeshStandardMaterial?F.environment:null,j=(w.isMeshStandardMaterial?e:t).get(w.envMap||Y),X=j&&j.mapping===Bs?j.image.height:null,nt=g[w.type];w.precision!==null&&(p=n.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));const at=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,pt=at!==void 0?at.length:0;let Ut=0;W.morphAttributes.position!==void 0&&(Ut=1),W.morphAttributes.normal!==void 0&&(Ut=2),W.morphAttributes.color!==void 0&&(Ut=3);let Yt,K,it,ft;if(nt){const ne=hi[nt];Yt=ne.vertexShader,K=ne.fragmentShader}else Yt=w.vertexShader,K=w.fragmentShader,l.update(w),it=l.getVertexShaderID(w),ft=l.getFragmentShaderID(w);const rt=a.getRenderTarget(),Et=a.state.buffers.depth.getReversed(),Qt=N.isInstancedMesh===!0,Lt=N.isBatchedMesh===!0,ve=!!w.map,pe=!!w.matcap,Gt=!!j,I=!!w.aoMap,qe=!!w.lightMap,Vt=!!w.bumpMap,Wt=!!w.normalMap,bt=!!w.displacementMap,ce=!!w.emissiveMap,St=!!w.metalnessMap,T=!!w.roughnessMap,x=w.anisotropy>0,z=w.clearcoat>0,Z=w.dispersion>0,Q=w.iridescence>0,$=w.sheen>0,yt=w.transmission>0,ct=x&&!!w.anisotropyMap,gt=z&&!!w.clearcoatMap,qt=z&&!!w.clearcoatNormalMap,et=z&&!!w.clearcoatRoughnessMap,vt=Q&&!!w.iridescenceMap,Pt=Q&&!!w.iridescenceThicknessMap,Dt=$&&!!w.sheenColorMap,_t=$&&!!w.sheenRoughnessMap,Xt=!!w.specularMap,Bt=!!w.specularColorMap,oe=!!w.specularIntensityMap,U=yt&&!!w.transmissionMap,ot=yt&&!!w.thicknessMap,q=!!w.gradientMap,J=!!w.alphaMap,ut=w.alphaTest>0,dt=!!w.alphaHash,Nt=!!w.extensions;let me=Ui;w.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(me=a.toneMapping);const Ce={shaderID:nt,shaderType:w.type,shaderName:w.name,vertexShader:Yt,fragmentShader:K,defines:w.defines,customVertexShaderID:it,customFragmentShaderID:ft,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Lt,batchingColor:Lt&&N._colorsTexture!==null,instancing:Qt,instancingColor:Qt&&N.instanceColor!==null,instancingMorph:Qt&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:rt===null?a.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:An,alphaToCoverage:!!w.alphaToCoverage,map:ve,matcap:pe,envMap:Gt,envMapMode:Gt&&j.mapping,envMapCubeUVHeight:X,aoMap:I,lightMap:qe,bumpMap:Vt,normalMap:Wt,displacementMap:u&&bt,emissiveMap:ce,normalMapObjectSpace:Wt&&w.normalMapType===Dc,normalMapTangentSpace:Wt&&w.normalMapType===xl,metalnessMap:St,roughnessMap:T,anisotropy:x,anisotropyMap:ct,clearcoat:z,clearcoatMap:gt,clearcoatNormalMap:qt,clearcoatRoughnessMap:et,dispersion:Z,iridescence:Q,iridescenceMap:vt,iridescenceThicknessMap:Pt,sheen:$,sheenColorMap:Dt,sheenRoughnessMap:_t,specularMap:Xt,specularColorMap:Bt,specularIntensityMap:oe,transmission:yt,transmissionMap:U,thicknessMap:ot,gradientMap:q,opaque:w.transparent===!1&&w.blending===xn&&w.alphaToCoverage===!1,alphaMap:J,alphaTest:ut,alphaHash:dt,combine:w.combine,mapUv:ve&&v(w.map.channel),aoMapUv:I&&v(w.aoMap.channel),lightMapUv:qe&&v(w.lightMap.channel),bumpMapUv:Vt&&v(w.bumpMap.channel),normalMapUv:Wt&&v(w.normalMap.channel),displacementMapUv:bt&&v(w.displacementMap.channel),emissiveMapUv:ce&&v(w.emissiveMap.channel),metalnessMapUv:St&&v(w.metalnessMap.channel),roughnessMapUv:T&&v(w.roughnessMap.channel),anisotropyMapUv:ct&&v(w.anisotropyMap.channel),clearcoatMapUv:gt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:qt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:_t&&v(w.sheenRoughnessMap.channel),specularMapUv:Xt&&v(w.specularMap.channel),specularColorMapUv:Bt&&v(w.specularColorMap.channel),specularIntensityMapUv:oe&&v(w.specularIntensityMap.channel),transmissionMapUv:U&&v(w.transmissionMap.channel),thicknessMapUv:ot&&v(w.thicknessMap.channel),alphaMapUv:J&&v(w.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Wt||x),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!W.attributes.uv&&(ve||J),fog:!!V,useFog:w.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Et,skinning:N.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Ut,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:a.shadowMap.enabled&&D.length>0,shadowMapType:a.shadowMap.type,toneMapping:me,decodeVideoTexture:ve&&w.map.isVideoTexture===!0&&$t.getTransfer(w.map.colorSpace)===se,decodeVideoTextureEmissive:ce&&w.emissiveMap.isVideoTexture===!0&&$t.getTransfer(w.emissiveMap.colorSpace)===se,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===fe,flipSided:w.side===ze,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Nt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&w.extensions.multiDraw===!0||Lt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function f(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const D in w.defines)M.push(D),M.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(S(M,w),b(M,w),M.push(a.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function S(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function b(w,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),w.push(o.mask)}function _(w){const M=g[w.type];let D;if(M){const F=hi[M];D=$n.clone(F.uniforms)}else D=w.uniforms;return D}function C(w,M){let D;for(let F=0,N=h.length;F<N;F++){const V=h[F];if(V.cacheKey===M){D=V,++D.usedTimes;break}}return D===void 0&&(D=new Hp(a,M,w,s),h.push(D)),D}function R(w){if(--w.usedTimes===0){const M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function A(w){l.remove(w)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:C,releaseProgram:R,releaseShaderCache:A,programs:h,dispose:L}}function Yp(){let a=new WeakMap;function t(r){return a.has(r)}function e(r){let o=a.get(r);return o===void 0&&(o={},a.set(r,o)),o}function i(r){a.delete(r)}function n(r,o,l){a.get(r)[o]=l}function s(){a=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function qp(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.z!==t.z?a.z-t.z:a.id-t.id}function Go(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function Vo(){const a=[];let t=0;const e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function r(d,u,p,g,v,m){let f=a[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},a[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=v,f.group=m),t++,f}function o(d,u,p,g,v,m){const f=r(d,u,p,g,v,m);p.transmission>0?i.push(f):p.transparent===!0?n.push(f):e.push(f)}function l(d,u,p,g,v,m){const f=r(d,u,p,g,v,m);p.transmission>0?i.unshift(f):p.transparent===!0?n.unshift(f):e.unshift(f)}function c(d,u){e.length>1&&e.sort(d||qp),i.length>1&&i.sort(u||Go),n.length>1&&n.sort(u||Go)}function h(){for(let d=t,u=a.length;d<u;d++){const p=a[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:o,unshift:l,finish:h,sort:c}}function Kp(){let a=new WeakMap;function t(i,n){const s=a.get(i);let r;return s===void 0?(r=new Vo,a.set(i,[r])):n>=s.length?(r=new Vo,s.push(r)):r=s[n],r}function e(){a=new WeakMap}return{get:t,dispose:e}}function $p(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Mt};break;case"SpotLight":e={position:new P,direction:new P,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new P,halfWidth:new P,halfHeight:new P};break}return a[t.id]=e,e}}}function jp(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=e,e}}}let Zp=0;function Jp(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function Qp(a){const t=new $p,e=jp(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);const n=new P,s=new de,r=new de;function o(c){let h=0,d=0,u=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,S=0,b=0,_=0,C=0,R=0,A=0;c.sort(Jp);for(let w=0,M=c.length;w<M;w++){const D=c[w],F=D.color,N=D.intensity,V=D.distance,W=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=F.r*N,d+=F.g*N,u+=F.b*N;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(D.sh.coefficients[Y],N);A++}else if(D.isDirectionalLight){const Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const j=D.shadow,X=e.get(D);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,i.directionalShadow[p]=X,i.directionalShadowMap[p]=W,i.directionalShadowMatrix[p]=D.shadow.matrix,S++}i.directional[p]=Y,p++}else if(D.isSpotLight){const Y=t.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(F).multiplyScalar(N),Y.distance=V,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,i.spot[v]=Y;const j=D.shadow;if(D.map&&(i.spotLightMap[C]=D.map,C++,j.updateMatrices(D),D.castShadow&&R++),i.spotLightMatrix[v]=j.matrix,D.castShadow){const X=e.get(D);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,i.spotShadow[v]=X,i.spotShadowMap[v]=W,_++}v++}else if(D.isRectAreaLight){const Y=t.get(D);Y.color.copy(F).multiplyScalar(N),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=Y,m++}else if(D.isPointLight){const Y=t.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){const j=D.shadow,X=e.get(D);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,X.shadowCameraNear=j.camera.near,X.shadowCameraFar=j.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=W,i.pointShadowMatrix[g]=D.shadow.matrix,b++}i.point[g]=Y,g++}else if(D.isHemisphereLight){const Y=t.get(D);Y.skyColor.copy(D.color).multiplyScalar(N),Y.groundColor.copy(D.groundColor).multiplyScalar(N),i.hemi[f]=Y,f++}}m>0&&(a.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=st.LTC_FLOAT_1,i.rectAreaLTC2=st.LTC_FLOAT_2):(i.rectAreaLTC1=st.LTC_HALF_1,i.rectAreaLTC2=st.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const L=i.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==f||L.numDirectionalShadows!==S||L.numPointShadows!==b||L.numSpotShadows!==_||L.numSpotMaps!==C||L.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=_+C-R,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=A,L.directionalLength=p,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=f,L.numDirectionalShadows=S,L.numPointShadows=b,L.numSpotShadows=_,L.numSpotMaps=C,L.numLightProbes=A,i.version=Zp++)}function l(c,h){let d=0,u=0,p=0,g=0,v=0;const m=h.matrixWorldInverse;for(let f=0,S=c.length;f<S;f++){const b=c[f];if(b.isDirectionalLight){const _=i.directional[d];_.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),d++}else if(b.isSpotLight){const _=i.spot[p];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),r.identity(),s.copy(b.matrixWorld),s.premultiply(m),r.extractRotation(s),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(b.isPointLight){const _=i.point[u];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){const _=i.hemi[v];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function Wo(a){const t=new Qp(a),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function r(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function tm(a){let t=new WeakMap;function e(n,s=0){const r=t.get(n);let o;return r===void 0?(o=new Wo(a),t.set(n,[o])):s>=r.length?(o=new Wo(a),r.push(o)):o=r[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const em=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,im=`uniform sampler2D shadow_pass;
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
}`;function nm(a,t,e){let i=new wr;const n=new Ct,s=new Ct,r=new ae,o=new yh({depthPacking:Lc}),l=new Sh,c={},h=e.maxTextureSize,d={[Ni]:ze,[ze]:Ni,[fe]:fe},u=new Me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:em,fragmentShader:im}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ie;g.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new B(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tl;let f=this.type;this.render=function(R,A,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const w=a.getRenderTarget(),M=a.getActiveCubeFace(),D=a.getActiveMipmapLevel(),F=a.state;F.setBlending(bi),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const N=f!==yi&&this.type===yi,V=f===yi&&this.type!==yi;for(let W=0,Y=R.length;W<Y;W++){const j=R[W],X=j.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;n.copy(X.mapSize);const nt=X.getFrameExtents();if(n.multiply(nt),s.copy(X.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/nt.x),n.x=s.x*nt.x,X.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/nt.y),n.y=s.y*nt.y,X.mapSize.y=s.y)),X.map===null||N===!0||V===!0){const pt=this.type!==yi?{minFilter:oi,magFilter:oi}:{};X.map!==null&&X.map.dispose(),X.map=new li(n.x,n.y,pt),X.map.texture.name=j.name+".shadowMap",X.camera.updateProjectionMatrix()}a.setRenderTarget(X.map),a.clear();const at=X.getViewportCount();for(let pt=0;pt<at;pt++){const Ut=X.getViewport(pt);r.set(s.x*Ut.x,s.y*Ut.y,s.x*Ut.z,s.y*Ut.w),F.viewport(r),X.updateMatrices(j,pt),i=X.getFrustum(),_(A,L,X.camera,j,this.type)}X.isPointLightShadow!==!0&&this.type===yi&&S(X,L),X.needsUpdate=!1}f=this.type,m.needsUpdate=!1,a.setRenderTarget(w,M,D)};function S(R,A){const L=t.update(v);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new li(n.x,n.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,a.setRenderTarget(R.mapPass),a.clear(),a.renderBufferDirect(A,null,L,u,v,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,a.setRenderTarget(R.map),a.clear(),a.renderBufferDirect(A,null,L,p,v,null)}function b(R,A,L,w){let M=null;const D=L.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(D!==void 0)M=D;else if(M=L.isPointLight===!0?l:o,a.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const F=M.uuid,N=A.uuid;let V=c[F];V===void 0&&(V={},c[F]=V);let W=V[N];W===void 0&&(W=M.clone(),V[N]=W,A.addEventListener("dispose",C)),M=W}if(M.visible=A.visible,M.wireframe=A.wireframe,w===yi?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:d[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const F=a.properties.get(M);F.light=L}return M}function _(R,A,L,w,M){if(R.visible===!1)return;if(R.layers.test(A.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===yi)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,R.matrixWorld);const N=t.update(R),V=R.material;if(Array.isArray(V)){const W=N.groups;for(let Y=0,j=W.length;Y<j;Y++){const X=W[Y],nt=V[X.materialIndex];if(nt&&nt.visible){const at=b(R,nt,w,M);R.onBeforeShadow(a,R,A,L,N,at,X),a.renderBufferDirect(L,null,N,at,R,X),R.onAfterShadow(a,R,A,L,N,at,X)}}}else if(V.visible){const W=b(R,V,w,M);R.onBeforeShadow(a,R,A,L,N,W,null),a.renderBufferDirect(L,null,N,W,R,null),R.onAfterShadow(a,R,A,L,N,W,null)}}const F=R.children;for(let N=0,V=F.length;N<V;N++)_(F[N],A,L,w,M)}function C(R){R.target.removeEventListener("dispose",C);for(const L in c){const w=c[L],M=R.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const sm={[wa]:Ta,[Aa]:Pa,[Ra]:La,[Sn]:Ca,[Ta]:wa,[Pa]:Aa,[La]:Ra,[Ca]:Sn};function am(a,t){function e(){let U=!1;const ot=new ae;let q=null;const J=new ae(0,0,0,0);return{setMask:function(ut){q!==ut&&!U&&(a.colorMask(ut,ut,ut,ut),q=ut)},setLocked:function(ut){U=ut},setClear:function(ut,dt,Nt,me,Ce){Ce===!0&&(ut*=me,dt*=me,Nt*=me),ot.set(ut,dt,Nt,me),J.equals(ot)===!1&&(a.clearColor(ut,dt,Nt,me),J.copy(ot))},reset:function(){U=!1,q=null,J.set(-1,0,0,0)}}}function i(){let U=!1,ot=!1,q=null,J=null,ut=null;return{setReversed:function(dt){if(ot!==dt){const Nt=t.get("EXT_clip_control");ot?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);const me=ut;ut=null,this.setClear(me)}ot=dt},getReversed:function(){return ot},setTest:function(dt){dt?rt(a.DEPTH_TEST):Et(a.DEPTH_TEST)},setMask:function(dt){q!==dt&&!U&&(a.depthMask(dt),q=dt)},setFunc:function(dt){if(ot&&(dt=sm[dt]),J!==dt){switch(dt){case wa:a.depthFunc(a.NEVER);break;case Ta:a.depthFunc(a.ALWAYS);break;case Aa:a.depthFunc(a.LESS);break;case Sn:a.depthFunc(a.LEQUAL);break;case Ra:a.depthFunc(a.EQUAL);break;case Ca:a.depthFunc(a.GEQUAL);break;case Pa:a.depthFunc(a.GREATER);break;case La:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}J=dt}},setLocked:function(dt){U=dt},setClear:function(dt){ut!==dt&&(ot&&(dt=1-dt),a.clearDepth(dt),ut=dt)},reset:function(){U=!1,q=null,J=null,ut=null,ot=!1}}}function n(){let U=!1,ot=null,q=null,J=null,ut=null,dt=null,Nt=null,me=null,Ce=null;return{setTest:function(ne){U||(ne?rt(a.STENCIL_TEST):Et(a.STENCIL_TEST))},setMask:function(ne){ot!==ne&&!U&&(a.stencilMask(ne),ot=ne)},setFunc:function(ne,ti,mi){(q!==ne||J!==ti||ut!==mi)&&(a.stencilFunc(ne,ti,mi),q=ne,J=ti,ut=mi)},setOp:function(ne,ti,mi){(dt!==ne||Nt!==ti||me!==mi)&&(a.stencilOp(ne,ti,mi),dt=ne,Nt=ti,me=mi)},setLocked:function(ne){U=ne},setClear:function(ne){Ce!==ne&&(a.clearStencil(ne),Ce=ne)},reset:function(){U=!1,ot=null,q=null,J=null,ut=null,dt=null,Nt=null,me=null,Ce=null}}}const s=new e,r=new i,o=new n,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,p=[],g=null,v=!1,m=null,f=null,S=null,b=null,_=null,C=null,R=null,A=new Mt(0,0,0),L=0,w=!1,M=null,D=null,F=null,N=null,V=null;const W=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,j=0;const X=a.getParameter(a.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),Y=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),Y=j>=2);let nt=null,at={};const pt=a.getParameter(a.SCISSOR_BOX),Ut=a.getParameter(a.VIEWPORT),Yt=new ae().fromArray(pt),K=new ae().fromArray(Ut);function it(U,ot,q,J){const ut=new Uint8Array(4),dt=a.createTexture();a.bindTexture(U,dt),a.texParameteri(U,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(U,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Nt=0;Nt<q;Nt++)U===a.TEXTURE_3D||U===a.TEXTURE_2D_ARRAY?a.texImage3D(ot,0,a.RGBA,1,1,J,0,a.RGBA,a.UNSIGNED_BYTE,ut):a.texImage2D(ot+Nt,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,ut);return dt}const ft={};ft[a.TEXTURE_2D]=it(a.TEXTURE_2D,a.TEXTURE_2D,1),ft[a.TEXTURE_CUBE_MAP]=it(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[a.TEXTURE_2D_ARRAY]=it(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),ft[a.TEXTURE_3D]=it(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),rt(a.DEPTH_TEST),r.setFunc(Sn),Vt(!1),Wt(Hr),rt(a.CULL_FACE),I(bi);function rt(U){h[U]!==!0&&(a.enable(U),h[U]=!0)}function Et(U){h[U]!==!1&&(a.disable(U),h[U]=!1)}function Qt(U,ot){return d[U]!==ot?(a.bindFramebuffer(U,ot),d[U]=ot,U===a.DRAW_FRAMEBUFFER&&(d[a.FRAMEBUFFER]=ot),U===a.FRAMEBUFFER&&(d[a.DRAW_FRAMEBUFFER]=ot),!0):!1}function Lt(U,ot){let q=p,J=!1;if(U){q=u.get(ot),q===void 0&&(q=[],u.set(ot,q));const ut=U.textures;if(q.length!==ut.length||q[0]!==a.COLOR_ATTACHMENT0){for(let dt=0,Nt=ut.length;dt<Nt;dt++)q[dt]=a.COLOR_ATTACHMENT0+dt;q.length=ut.length,J=!0}}else q[0]!==a.BACK&&(q[0]=a.BACK,J=!0);J&&a.drawBuffers(q)}function ve(U){return g!==U?(a.useProgram(U),g=U,!0):!1}const pe={[$i]:a.FUNC_ADD,[hc]:a.FUNC_SUBTRACT,[dc]:a.FUNC_REVERSE_SUBTRACT};pe[uc]=a.MIN,pe[fc]=a.MAX;const Gt={[pc]:a.ZERO,[mc]:a.ONE,[gc]:a.SRC_COLOR,[Ea]:a.SRC_ALPHA,[Sc]:a.SRC_ALPHA_SATURATE,[Mc]:a.DST_COLOR,[_c]:a.DST_ALPHA,[vc]:a.ONE_MINUS_SRC_COLOR,[ba]:a.ONE_MINUS_SRC_ALPHA,[yc]:a.ONE_MINUS_DST_COLOR,[xc]:a.ONE_MINUS_DST_ALPHA,[Ec]:a.CONSTANT_COLOR,[bc]:a.ONE_MINUS_CONSTANT_COLOR,[wc]:a.CONSTANT_ALPHA,[Tc]:a.ONE_MINUS_CONSTANT_ALPHA};function I(U,ot,q,J,ut,dt,Nt,me,Ce,ne){if(U===bi){v===!0&&(Et(a.BLEND),v=!1);return}if(v===!1&&(rt(a.BLEND),v=!0),U!==cc){if(U!==m||ne!==w){if((f!==$i||_!==$i)&&(a.blendEquation(a.FUNC_ADD),f=$i,_=$i),ne)switch(U){case xn:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case di:a.blendFunc(a.ONE,a.ONE);break;case Gr:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Vr:a.blendFuncSeparate(a.ZERO,a.SRC_COLOR,a.ZERO,a.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case xn:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case di:a.blendFunc(a.SRC_ALPHA,a.ONE);break;case Gr:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Vr:a.blendFunc(a.ZERO,a.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}S=null,b=null,C=null,R=null,A.set(0,0,0),L=0,m=U,w=ne}return}ut=ut||ot,dt=dt||q,Nt=Nt||J,(ot!==f||ut!==_)&&(a.blendEquationSeparate(pe[ot],pe[ut]),f=ot,_=ut),(q!==S||J!==b||dt!==C||Nt!==R)&&(a.blendFuncSeparate(Gt[q],Gt[J],Gt[dt],Gt[Nt]),S=q,b=J,C=dt,R=Nt),(me.equals(A)===!1||Ce!==L)&&(a.blendColor(me.r,me.g,me.b,Ce),A.copy(me),L=Ce),m=U,w=!1}function qe(U,ot){U.side===fe?Et(a.CULL_FACE):rt(a.CULL_FACE);let q=U.side===ze;ot&&(q=!q),Vt(q),U.blending===xn&&U.transparent===!1?I(bi):I(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),s.setMask(U.colorWrite);const J=U.stencilWrite;o.setTest(J),J&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ce(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?rt(a.SAMPLE_ALPHA_TO_COVERAGE):Et(a.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(U){M!==U&&(U?a.frontFace(a.CW):a.frontFace(a.CCW),M=U)}function Wt(U){U!==rc?(rt(a.CULL_FACE),U!==D&&(U===Hr?a.cullFace(a.BACK):U===oc?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):Et(a.CULL_FACE),D=U}function bt(U){U!==F&&(Y&&a.lineWidth(U),F=U)}function ce(U,ot,q){U?(rt(a.POLYGON_OFFSET_FILL),(N!==ot||V!==q)&&(a.polygonOffset(ot,q),N=ot,V=q)):Et(a.POLYGON_OFFSET_FILL)}function St(U){U?rt(a.SCISSOR_TEST):Et(a.SCISSOR_TEST)}function T(U){U===void 0&&(U=a.TEXTURE0+W-1),nt!==U&&(a.activeTexture(U),nt=U)}function x(U,ot,q){q===void 0&&(nt===null?q=a.TEXTURE0+W-1:q=nt);let J=at[q];J===void 0&&(J={type:void 0,texture:void 0},at[q]=J),(J.type!==U||J.texture!==ot)&&(nt!==q&&(a.activeTexture(q),nt=q),a.bindTexture(U,ot||ft[U]),J.type=U,J.texture=ot)}function z(){const U=at[nt];U!==void 0&&U.type!==void 0&&(a.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Z(){try{a.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{a.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{a.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{a.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(){try{a.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function gt(){try{a.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qt(){try{a.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{a.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function vt(){try{a.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{a.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(U){Yt.equals(U)===!1&&(a.scissor(U.x,U.y,U.z,U.w),Yt.copy(U))}function _t(U){K.equals(U)===!1&&(a.viewport(U.x,U.y,U.z,U.w),K.copy(U))}function Xt(U,ot){let q=c.get(ot);q===void 0&&(q=new WeakMap,c.set(ot,q));let J=q.get(U);J===void 0&&(J=a.getUniformBlockIndex(ot,U.name),q.set(U,J))}function Bt(U,ot){const J=c.get(ot).get(U);l.get(ot)!==J&&(a.uniformBlockBinding(ot,J,U.__bindingPointIndex),l.set(ot,J))}function oe(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),r.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),h={},nt=null,at={},d={},u=new WeakMap,p=[],g=null,v=!1,m=null,f=null,S=null,b=null,_=null,C=null,R=null,A=new Mt(0,0,0),L=0,w=!1,M=null,D=null,F=null,N=null,V=null,Yt.set(0,0,a.canvas.width,a.canvas.height),K.set(0,0,a.canvas.width,a.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:rt,disable:Et,bindFramebuffer:Qt,drawBuffers:Lt,useProgram:ve,setBlending:I,setMaterial:qe,setFlipSided:Vt,setCullFace:Wt,setLineWidth:bt,setPolygonOffset:ce,setScissorTest:St,activeTexture:T,bindTexture:x,unbindTexture:z,compressedTexImage2D:Z,compressedTexImage3D:Q,texImage2D:vt,texImage3D:Pt,updateUBOMapping:Xt,uniformBlockBinding:Bt,texStorage2D:qt,texStorage3D:et,texSubImage2D:$,texSubImage3D:yt,compressedTexSubImage2D:ct,compressedTexSubImage3D:gt,scissor:Dt,viewport:_t,reset:oe}}function rm(a,t,e,i,n,s,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,h=new WeakMap;let d;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,x){return p?new OffscreenCanvas(T,x):Kn("canvas")}function v(T,x,z){let Z=1;const Q=St(T);if((Q.width>z||Q.height>z)&&(Z=z/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const $=Math.floor(Z*Q.width),yt=Math.floor(Z*Q.height);d===void 0&&(d=g($,yt));const ct=x?g($,yt):d;return ct.width=$,ct.height=yt,ct.getContext("2d").drawImage(T,0,0,$,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+$+"x"+yt+")."),ct}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function m(T){return T.generateMipmaps}function f(T){a.generateMipmap(T)}function S(T){return T.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?a.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function b(T,x,z,Z,Q=!1){if(T!==null){if(a[T]!==void 0)return a[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let $=x;if(x===a.RED&&(z===a.FLOAT&&($=a.R32F),z===a.HALF_FLOAT&&($=a.R16F),z===a.UNSIGNED_BYTE&&($=a.R8)),x===a.RED_INTEGER&&(z===a.UNSIGNED_BYTE&&($=a.R8UI),z===a.UNSIGNED_SHORT&&($=a.R16UI),z===a.UNSIGNED_INT&&($=a.R32UI),z===a.BYTE&&($=a.R8I),z===a.SHORT&&($=a.R16I),z===a.INT&&($=a.R32I)),x===a.RG&&(z===a.FLOAT&&($=a.RG32F),z===a.HALF_FLOAT&&($=a.RG16F),z===a.UNSIGNED_BYTE&&($=a.RG8)),x===a.RG_INTEGER&&(z===a.UNSIGNED_BYTE&&($=a.RG8UI),z===a.UNSIGNED_SHORT&&($=a.RG16UI),z===a.UNSIGNED_INT&&($=a.RG32UI),z===a.BYTE&&($=a.RG8I),z===a.SHORT&&($=a.RG16I),z===a.INT&&($=a.RG32I)),x===a.RGB_INTEGER&&(z===a.UNSIGNED_BYTE&&($=a.RGB8UI),z===a.UNSIGNED_SHORT&&($=a.RGB16UI),z===a.UNSIGNED_INT&&($=a.RGB32UI),z===a.BYTE&&($=a.RGB8I),z===a.SHORT&&($=a.RGB16I),z===a.INT&&($=a.RGB32I)),x===a.RGBA_INTEGER&&(z===a.UNSIGNED_BYTE&&($=a.RGBA8UI),z===a.UNSIGNED_SHORT&&($=a.RGBA16UI),z===a.UNSIGNED_INT&&($=a.RGBA32UI),z===a.BYTE&&($=a.RGBA8I),z===a.SHORT&&($=a.RGBA16I),z===a.INT&&($=a.RGBA32I)),x===a.RGB&&z===a.UNSIGNED_INT_5_9_9_9_REV&&($=a.RGB9_E5),x===a.RGBA){const yt=Q?Us:$t.getTransfer(Z);z===a.FLOAT&&($=a.RGBA32F),z===a.HALF_FLOAT&&($=a.RGBA16F),z===a.UNSIGNED_BYTE&&($=yt===se?a.SRGB8_ALPHA8:a.RGBA8),z===a.UNSIGNED_SHORT_4_4_4_4&&($=a.RGBA4),z===a.UNSIGNED_SHORT_5_5_5_1&&($=a.RGB5_A1)}return($===a.R16F||$===a.R32F||$===a.RG16F||$===a.RG32F||$===a.RGBA16F||$===a.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(T,x){let z;return T?x===null||x===tn||x===wn?z=a.DEPTH24_STENCIL8:x===Si?z=a.DEPTH32F_STENCIL8:x===qn&&(z=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===tn||x===wn?z=a.DEPTH_COMPONENT24:x===Si?z=a.DEPTH_COMPONENT32F:x===qn&&(z=a.DEPTH_COMPONENT16),z}function C(T,x){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==oi&&T.minFilter!==ke?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function R(T){const x=T.target;x.removeEventListener("dispose",R),L(x),x.isVideoTexture&&h.delete(x)}function A(T){const x=T.target;x.removeEventListener("dispose",A),M(x)}function L(T){const x=i.get(T);if(x.__webglInit===void 0)return;const z=T.source,Z=u.get(z);if(Z){const Q=Z[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&w(T),Object.keys(Z).length===0&&u.delete(z)}i.remove(T)}function w(T){const x=i.get(T);a.deleteTexture(x.__webglTexture);const z=T.source,Z=u.get(z);delete Z[x.__cacheKey],r.memory.textures--}function M(T){const x=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let Q=0;Q<x.__webglFramebuffer[Z].length;Q++)a.deleteFramebuffer(x.__webglFramebuffer[Z][Q]);else a.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&a.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)a.deleteFramebuffer(x.__webglFramebuffer[Z]);else a.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&a.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&a.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&a.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&a.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const z=T.textures;for(let Z=0,Q=z.length;Z<Q;Z++){const $=i.get(z[Z]);$.__webglTexture&&(a.deleteTexture($.__webglTexture),r.memory.textures--),i.remove(z[Z])}i.remove(T)}let D=0;function F(){D=0}function N(){const T=D;return T>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+n.maxTextures),D+=1,T}function V(T){const x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function W(T,x){const z=i.get(T);if(T.isVideoTexture&&bt(T),T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){const Z=T.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(z,T,x);return}}e.bindTexture(a.TEXTURE_2D,z.__webglTexture,a.TEXTURE0+x)}function Y(T,x){const z=i.get(T);if(T.version>0&&z.__version!==T.version){K(z,T,x);return}e.bindTexture(a.TEXTURE_2D_ARRAY,z.__webglTexture,a.TEXTURE0+x)}function j(T,x){const z=i.get(T);if(T.version>0&&z.__version!==T.version){K(z,T,x);return}e.bindTexture(a.TEXTURE_3D,z.__webglTexture,a.TEXTURE0+x)}function X(T,x){const z=i.get(T);if(T.version>0&&z.__version!==T.version){it(z,T,x);return}e.bindTexture(a.TEXTURE_CUBE_MAP,z.__webglTexture,a.TEXTURE0+x)}const nt={[Fa]:a.REPEAT,[Zi]:a.CLAMP_TO_EDGE,[Ua]:a.MIRRORED_REPEAT},at={[oi]:a.NEAREST,[Cc]:a.NEAREST_MIPMAP_NEAREST,[ss]:a.NEAREST_MIPMAP_LINEAR,[ke]:a.LINEAR,[Ws]:a.LINEAR_MIPMAP_NEAREST,[Ji]:a.LINEAR_MIPMAP_LINEAR},pt={[Ic]:a.NEVER,[kc]:a.ALWAYS,[Fc]:a.LESS,[Ml]:a.LEQUAL,[Uc]:a.EQUAL,[Bc]:a.GEQUAL,[Nc]:a.GREATER,[Oc]:a.NOTEQUAL};function Ut(T,x){if(x.type===Si&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===ke||x.magFilter===Ws||x.magFilter===ss||x.magFilter===Ji||x.minFilter===ke||x.minFilter===Ws||x.minFilter===ss||x.minFilter===Ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(T,a.TEXTURE_WRAP_S,nt[x.wrapS]),a.texParameteri(T,a.TEXTURE_WRAP_T,nt[x.wrapT]),(T===a.TEXTURE_3D||T===a.TEXTURE_2D_ARRAY)&&a.texParameteri(T,a.TEXTURE_WRAP_R,nt[x.wrapR]),a.texParameteri(T,a.TEXTURE_MAG_FILTER,at[x.magFilter]),a.texParameteri(T,a.TEXTURE_MIN_FILTER,at[x.minFilter]),x.compareFunction&&(a.texParameteri(T,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(T,a.TEXTURE_COMPARE_FUNC,pt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===oi||x.minFilter!==ss&&x.minFilter!==Ji||x.type===Si&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");a.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,n.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Yt(T,x){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",R));const Z=x.source;let Q=u.get(Z);Q===void 0&&(Q={},u.set(Z,Q));const $=V(x);if($!==T.__cacheKey){Q[$]===void 0&&(Q[$]={texture:a.createTexture(),usedTimes:0},r.memory.textures++,z=!0),Q[$].usedTimes++;const yt=Q[T.__cacheKey];yt!==void 0&&(Q[T.__cacheKey].usedTimes--,yt.usedTimes===0&&w(x)),T.__cacheKey=$,T.__webglTexture=Q[$].texture}return z}function K(T,x,z){let Z=a.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Z=a.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Z=a.TEXTURE_3D);const Q=Yt(T,x),$=x.source;e.bindTexture(Z,T.__webglTexture,a.TEXTURE0+z);const yt=i.get($);if($.version!==yt.__version||Q===!0){e.activeTexture(a.TEXTURE0+z);const ct=$t.getPrimaries($t.workingColorSpace),gt=x.colorSpace===Fi?null:$t.getPrimaries(x.colorSpace),qt=x.colorSpace===Fi||ct===gt?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,x.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,x.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let et=v(x.image,!1,n.maxTextureSize);et=ce(x,et);const vt=s.convert(x.format,x.colorSpace),Pt=s.convert(x.type);let Dt=b(x.internalFormat,vt,Pt,x.colorSpace,x.isVideoTexture);Ut(Z,x);let _t;const Xt=x.mipmaps,Bt=x.isVideoTexture!==!0,oe=yt.__version===void 0||Q===!0,U=$.dataReady,ot=C(x,et);if(x.isDepthTexture)Dt=_(x.format===Tn,x.type),oe&&(Bt?e.texStorage2D(a.TEXTURE_2D,1,Dt,et.width,et.height):e.texImage2D(a.TEXTURE_2D,0,Dt,et.width,et.height,0,vt,Pt,null));else if(x.isDataTexture)if(Xt.length>0){Bt&&oe&&e.texStorage2D(a.TEXTURE_2D,ot,Dt,Xt[0].width,Xt[0].height);for(let q=0,J=Xt.length;q<J;q++)_t=Xt[q],Bt?U&&e.texSubImage2D(a.TEXTURE_2D,q,0,0,_t.width,_t.height,vt,Pt,_t.data):e.texImage2D(a.TEXTURE_2D,q,Dt,_t.width,_t.height,0,vt,Pt,_t.data);x.generateMipmaps=!1}else Bt?(oe&&e.texStorage2D(a.TEXTURE_2D,ot,Dt,et.width,et.height),U&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,et.width,et.height,vt,Pt,et.data)):e.texImage2D(a.TEXTURE_2D,0,Dt,et.width,et.height,0,vt,Pt,et.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Bt&&oe&&e.texStorage3D(a.TEXTURE_2D_ARRAY,ot,Dt,Xt[0].width,Xt[0].height,et.depth);for(let q=0,J=Xt.length;q<J;q++)if(_t=Xt[q],x.format!==ri)if(vt!==null)if(Bt){if(U)if(x.layerUpdates.size>0){const ut=Mo(_t.width,_t.height,x.format,x.type);for(const dt of x.layerUpdates){const Nt=_t.data.subarray(dt*ut/_t.data.BYTES_PER_ELEMENT,(dt+1)*ut/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,q,0,0,dt,_t.width,_t.height,1,vt,Nt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,q,0,0,0,_t.width,_t.height,et.depth,vt,_t.data)}else e.compressedTexImage3D(a.TEXTURE_2D_ARRAY,q,Dt,_t.width,_t.height,et.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?U&&e.texSubImage3D(a.TEXTURE_2D_ARRAY,q,0,0,0,_t.width,_t.height,et.depth,vt,Pt,_t.data):e.texImage3D(a.TEXTURE_2D_ARRAY,q,Dt,_t.width,_t.height,et.depth,0,vt,Pt,_t.data)}else{Bt&&oe&&e.texStorage2D(a.TEXTURE_2D,ot,Dt,Xt[0].width,Xt[0].height);for(let q=0,J=Xt.length;q<J;q++)_t=Xt[q],x.format!==ri?vt!==null?Bt?U&&e.compressedTexSubImage2D(a.TEXTURE_2D,q,0,0,_t.width,_t.height,vt,_t.data):e.compressedTexImage2D(a.TEXTURE_2D,q,Dt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?U&&e.texSubImage2D(a.TEXTURE_2D,q,0,0,_t.width,_t.height,vt,Pt,_t.data):e.texImage2D(a.TEXTURE_2D,q,Dt,_t.width,_t.height,0,vt,Pt,_t.data)}else if(x.isDataArrayTexture)if(Bt){if(oe&&e.texStorage3D(a.TEXTURE_2D_ARRAY,ot,Dt,et.width,et.height,et.depth),U)if(x.layerUpdates.size>0){const q=Mo(et.width,et.height,x.format,x.type);for(const J of x.layerUpdates){const ut=et.data.subarray(J*q/et.data.BYTES_PER_ELEMENT,(J+1)*q/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,J,et.width,et.height,1,vt,Pt,ut)}x.clearLayerUpdates()}else e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,vt,Pt,et.data)}else e.texImage3D(a.TEXTURE_2D_ARRAY,0,Dt,et.width,et.height,et.depth,0,vt,Pt,et.data);else if(x.isData3DTexture)Bt?(oe&&e.texStorage3D(a.TEXTURE_3D,ot,Dt,et.width,et.height,et.depth),U&&e.texSubImage3D(a.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,vt,Pt,et.data)):e.texImage3D(a.TEXTURE_3D,0,Dt,et.width,et.height,et.depth,0,vt,Pt,et.data);else if(x.isFramebufferTexture){if(oe)if(Bt)e.texStorage2D(a.TEXTURE_2D,ot,Dt,et.width,et.height);else{let q=et.width,J=et.height;for(let ut=0;ut<ot;ut++)e.texImage2D(a.TEXTURE_2D,ut,Dt,q,J,0,vt,Pt,null),q>>=1,J>>=1}}else if(Xt.length>0){if(Bt&&oe){const q=St(Xt[0]);e.texStorage2D(a.TEXTURE_2D,ot,Dt,q.width,q.height)}for(let q=0,J=Xt.length;q<J;q++)_t=Xt[q],Bt?U&&e.texSubImage2D(a.TEXTURE_2D,q,0,0,vt,Pt,_t):e.texImage2D(a.TEXTURE_2D,q,Dt,vt,Pt,_t);x.generateMipmaps=!1}else if(Bt){if(oe){const q=St(et);e.texStorage2D(a.TEXTURE_2D,ot,Dt,q.width,q.height)}U&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,vt,Pt,et)}else e.texImage2D(a.TEXTURE_2D,0,Dt,vt,Pt,et);m(x)&&f(Z),yt.__version=$.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function it(T,x,z){if(x.image.length!==6)return;const Z=Yt(T,x),Q=x.source;e.bindTexture(a.TEXTURE_CUBE_MAP,T.__webglTexture,a.TEXTURE0+z);const $=i.get(Q);if(Q.version!==$.__version||Z===!0){e.activeTexture(a.TEXTURE0+z);const yt=$t.getPrimaries($t.workingColorSpace),ct=x.colorSpace===Fi?null:$t.getPrimaries(x.colorSpace),gt=x.colorSpace===Fi||yt===ct?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,x.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,x.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const qt=x.isCompressedTexture||x.image[0].isCompressedTexture,et=x.image[0]&&x.image[0].isDataTexture,vt=[];for(let J=0;J<6;J++)!qt&&!et?vt[J]=v(x.image[J],!0,n.maxCubemapSize):vt[J]=et?x.image[J].image:x.image[J],vt[J]=ce(x,vt[J]);const Pt=vt[0],Dt=s.convert(x.format,x.colorSpace),_t=s.convert(x.type),Xt=b(x.internalFormat,Dt,_t,x.colorSpace),Bt=x.isVideoTexture!==!0,oe=$.__version===void 0||Z===!0,U=Q.dataReady;let ot=C(x,Pt);Ut(a.TEXTURE_CUBE_MAP,x);let q;if(qt){Bt&&oe&&e.texStorage2D(a.TEXTURE_CUBE_MAP,ot,Xt,Pt.width,Pt.height);for(let J=0;J<6;J++){q=vt[J].mipmaps;for(let ut=0;ut<q.length;ut++){const dt=q[ut];x.format!==ri?Dt!==null?Bt?U&&e.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,0,0,dt.width,dt.height,Dt,dt.data):e.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,Xt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?U&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,0,0,dt.width,dt.height,Dt,_t,dt.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,Xt,dt.width,dt.height,0,Dt,_t,dt.data)}}}else{if(q=x.mipmaps,Bt&&oe){q.length>0&&ot++;const J=St(vt[0]);e.texStorage2D(a.TEXTURE_CUBE_MAP,ot,Xt,J.width,J.height)}for(let J=0;J<6;J++)if(et){Bt?U&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,vt[J].width,vt[J].height,Dt,_t,vt[J].data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Xt,vt[J].width,vt[J].height,0,Dt,_t,vt[J].data);for(let ut=0;ut<q.length;ut++){const Nt=q[ut].image[J].image;Bt?U&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,0,0,Nt.width,Nt.height,Dt,_t,Nt.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,Xt,Nt.width,Nt.height,0,Dt,_t,Nt.data)}}else{Bt?U&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Dt,_t,vt[J]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Xt,Dt,_t,vt[J]);for(let ut=0;ut<q.length;ut++){const dt=q[ut];Bt?U&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,0,0,Dt,_t,dt.image[J]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,Xt,Dt,_t,dt.image[J])}}}m(x)&&f(a.TEXTURE_CUBE_MAP),$.__version=Q.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function ft(T,x,z,Z,Q,$){const yt=s.convert(z.format,z.colorSpace),ct=s.convert(z.type),gt=b(z.internalFormat,yt,ct,z.colorSpace),qt=i.get(x),et=i.get(z);if(et.__renderTarget=x,!qt.__hasExternalTextures){const vt=Math.max(1,x.width>>$),Pt=Math.max(1,x.height>>$);Q===a.TEXTURE_3D||Q===a.TEXTURE_2D_ARRAY?e.texImage3D(Q,$,gt,vt,Pt,x.depth,0,yt,ct,null):e.texImage2D(Q,$,gt,vt,Pt,0,yt,ct,null)}e.bindFramebuffer(a.FRAMEBUFFER,T),Wt(x)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,Z,Q,et.__webglTexture,0,Vt(x)):(Q===a.TEXTURE_2D||Q>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,Z,Q,et.__webglTexture,$),e.bindFramebuffer(a.FRAMEBUFFER,null)}function rt(T,x,z){if(a.bindRenderbuffer(a.RENDERBUFFER,T),x.depthBuffer){const Z=x.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,$=_(x.stencilBuffer,Q),yt=x.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,ct=Vt(x);Wt(x)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,ct,$,x.width,x.height):z?a.renderbufferStorageMultisample(a.RENDERBUFFER,ct,$,x.width,x.height):a.renderbufferStorage(a.RENDERBUFFER,$,x.width,x.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,yt,a.RENDERBUFFER,T)}else{const Z=x.textures;for(let Q=0;Q<Z.length;Q++){const $=Z[Q],yt=s.convert($.format,$.colorSpace),ct=s.convert($.type),gt=b($.internalFormat,yt,ct,$.colorSpace),qt=Vt(x);z&&Wt(x)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,qt,gt,x.width,x.height):Wt(x)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,qt,gt,x.width,x.height):a.renderbufferStorage(a.RENDERBUFFER,gt,x.width,x.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function Et(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(a.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(x.depthTexture);Z.__renderTarget=x,(!Z.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),W(x.depthTexture,0);const Q=Z.__webglTexture,$=Vt(x);if(x.depthTexture.format===Mn)Wt(x)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,Q,0,$):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,Q,0);else if(x.depthTexture.format===Tn)Wt(x)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,Q,0,$):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Qt(T){const x=i.get(T),z=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){const Z=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Z){const Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=Z}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Et(x.__webglFramebuffer,T)}else if(z){x.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(a.FRAMEBUFFER,x.__webglFramebuffer[Z]),x.__webglDepthbuffer[Z]===void 0)x.__webglDepthbuffer[Z]=a.createRenderbuffer(),rt(x.__webglDepthbuffer[Z],T,!1);else{const Q=T.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer[Z];a.bindRenderbuffer(a.RENDERBUFFER,$),a.framebufferRenderbuffer(a.FRAMEBUFFER,Q,a.RENDERBUFFER,$)}}else if(e.bindFramebuffer(a.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=a.createRenderbuffer(),rt(x.__webglDepthbuffer,T,!1);else{const Z=T.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Q=x.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,Q),a.framebufferRenderbuffer(a.FRAMEBUFFER,Z,a.RENDERBUFFER,Q)}e.bindFramebuffer(a.FRAMEBUFFER,null)}function Lt(T,x,z){const Z=i.get(T);x!==void 0&&ft(Z.__webglFramebuffer,T,T.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),z!==void 0&&Qt(T)}function ve(T){const x=T.texture,z=i.get(T),Z=i.get(x);T.addEventListener("dispose",A);const Q=T.textures,$=T.isWebGLCubeRenderTarget===!0,yt=Q.length>1;if(yt||(Z.__webglTexture===void 0&&(Z.__webglTexture=a.createTexture()),Z.__version=x.version,r.memory.textures++),$){z.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer[ct]=[];for(let gt=0;gt<x.mipmaps.length;gt++)z.__webglFramebuffer[ct][gt]=a.createFramebuffer()}else z.__webglFramebuffer[ct]=a.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer=[];for(let ct=0;ct<x.mipmaps.length;ct++)z.__webglFramebuffer[ct]=a.createFramebuffer()}else z.__webglFramebuffer=a.createFramebuffer();if(yt)for(let ct=0,gt=Q.length;ct<gt;ct++){const qt=i.get(Q[ct]);qt.__webglTexture===void 0&&(qt.__webglTexture=a.createTexture(),r.memory.textures++)}if(T.samples>0&&Wt(T)===!1){z.__webglMultisampledFramebuffer=a.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(a.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ct=0;ct<Q.length;ct++){const gt=Q[ct];z.__webglColorRenderbuffer[ct]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,z.__webglColorRenderbuffer[ct]);const qt=s.convert(gt.format,gt.colorSpace),et=s.convert(gt.type),vt=b(gt.internalFormat,qt,et,gt.colorSpace,T.isXRRenderTarget===!0),Pt=Vt(T);a.renderbufferStorageMultisample(a.RENDERBUFFER,Pt,vt,T.width,T.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ct,a.RENDERBUFFER,z.__webglColorRenderbuffer[ct])}a.bindRenderbuffer(a.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=a.createRenderbuffer(),rt(z.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(a.FRAMEBUFFER,null)}}if($){e.bindTexture(a.TEXTURE_CUBE_MAP,Z.__webglTexture),Ut(a.TEXTURE_CUBE_MAP,x);for(let ct=0;ct<6;ct++)if(x.mipmaps&&x.mipmaps.length>0)for(let gt=0;gt<x.mipmaps.length;gt++)ft(z.__webglFramebuffer[ct][gt],T,x,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+ct,gt);else ft(z.__webglFramebuffer[ct],T,x,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(x)&&f(a.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let ct=0,gt=Q.length;ct<gt;ct++){const qt=Q[ct],et=i.get(qt);e.bindTexture(a.TEXTURE_2D,et.__webglTexture),Ut(a.TEXTURE_2D,qt),ft(z.__webglFramebuffer,T,qt,a.COLOR_ATTACHMENT0+ct,a.TEXTURE_2D,0),m(qt)&&f(a.TEXTURE_2D)}e.unbindTexture()}else{let ct=a.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ct=T.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(ct,Z.__webglTexture),Ut(ct,x),x.mipmaps&&x.mipmaps.length>0)for(let gt=0;gt<x.mipmaps.length;gt++)ft(z.__webglFramebuffer[gt],T,x,a.COLOR_ATTACHMENT0,ct,gt);else ft(z.__webglFramebuffer,T,x,a.COLOR_ATTACHMENT0,ct,0);m(x)&&f(ct),e.unbindTexture()}T.depthBuffer&&Qt(T)}function pe(T){const x=T.textures;for(let z=0,Z=x.length;z<Z;z++){const Q=x[z];if(m(Q)){const $=S(T),yt=i.get(Q).__webglTexture;e.bindTexture($,yt),f($),e.unbindTexture()}}}const Gt=[],I=[];function qe(T){if(T.samples>0){if(Wt(T)===!1){const x=T.textures,z=T.width,Z=T.height;let Q=a.COLOR_BUFFER_BIT;const $=T.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,yt=i.get(T),ct=x.length>1;if(ct)for(let gt=0;gt<x.length;gt++)e.bindFramebuffer(a.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+gt,a.RENDERBUFFER,null),e.bindFramebuffer(a.FRAMEBUFFER,yt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+gt,a.TEXTURE_2D,null,0);e.bindFramebuffer(a.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let gt=0;gt<x.length;gt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=a.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=a.STENCIL_BUFFER_BIT)),ct){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,yt.__webglColorRenderbuffer[gt]);const qt=i.get(x[gt]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,qt,0)}a.blitFramebuffer(0,0,z,Z,0,0,z,Z,Q,a.NEAREST),l===!0&&(Gt.length=0,I.length=0,Gt.push(a.COLOR_ATTACHMENT0+gt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Gt.push($),I.push($),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,I)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(a.READ_FRAMEBUFFER,null),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),ct)for(let gt=0;gt<x.length;gt++){e.bindFramebuffer(a.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+gt,a.RENDERBUFFER,yt.__webglColorRenderbuffer[gt]);const qt=i.get(x[gt]).__webglTexture;e.bindFramebuffer(a.FRAMEBUFFER,yt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+gt,a.TEXTURE_2D,qt,0)}e.bindFramebuffer(a.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const x=T.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[x])}}}function Vt(T){return Math.min(n.maxSamples,T.samples)}function Wt(T){const x=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function bt(T){const x=r.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function ce(T,x){const z=T.colorSpace,Z=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==An&&z!==Fi&&($t.getTransfer(z)===se?(Z!==ri||Q!==Ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),x}function St(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=F,this.setTexture2D=W,this.setTexture2DArray=Y,this.setTexture3D=j,this.setTextureCube=X,this.rebindTextures=Lt,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=Wt}function om(a,t){function e(i,n=Fi){let s;const r=$t.getTransfer(n);if(i===Ai)return a.UNSIGNED_BYTE;if(i===vr)return a.UNSIGNED_SHORT_4_4_4_4;if(i===_r)return a.UNSIGNED_SHORT_5_5_5_1;if(i===dl)return a.UNSIGNED_INT_5_9_9_9_REV;if(i===cl)return a.BYTE;if(i===hl)return a.SHORT;if(i===qn)return a.UNSIGNED_SHORT;if(i===gr)return a.INT;if(i===tn)return a.UNSIGNED_INT;if(i===Si)return a.FLOAT;if(i===wi)return a.HALF_FLOAT;if(i===ul)return a.ALPHA;if(i===fl)return a.RGB;if(i===ri)return a.RGBA;if(i===pl)return a.LUMINANCE;if(i===ml)return a.LUMINANCE_ALPHA;if(i===Mn)return a.DEPTH_COMPONENT;if(i===Tn)return a.DEPTH_STENCIL;if(i===gl)return a.RED;if(i===xr)return a.RED_INTEGER;if(i===vl)return a.RG;if(i===Mr)return a.RG_INTEGER;if(i===yr)return a.RGBA_INTEGER;if(i===Cs||i===Ps||i===Ls||i===Ds)if(r===se)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Cs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ps)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ls)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ds)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Cs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ps)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ls)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ds)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Na||i===Oa||i===Ba||i===ka)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Na)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ba)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ka)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===za||i===Ha||i===Ga)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===za||i===Ha)return r===se?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ga)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Va||i===Wa||i===Xa||i===Ya||i===qa||i===Ka||i===$a||i===ja||i===Za||i===Ja||i===Qa||i===tr||i===er||i===ir)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Va)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wa)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xa)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ya)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qa)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ka)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$a)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ja)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Za)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ja)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qa)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tr)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===er)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ir)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Is||i===nr||i===sr)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Is)return r===se?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nr)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sr)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_l||i===ar||i===rr||i===or)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Is)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ar)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===rr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===or)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===wn?a.UNSIGNED_INT_24_8:a[i]!==void 0?a[i]:null}return{convert:e}}const lm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cm=`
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

}`;class hm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new Re,s=t.properties.get(n);s.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Me({vertexShader:lm,fragmentShader:cm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new B(new ye(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dm extends Pn{constructor(t,e){super();const i=this;let n=null,s=1,r=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null;const v=new hm,m=e.getContextAttributes();let f=null,S=null;const b=[],_=[],C=new Ct;let R=null;const A=new We;A.viewport=new ae;const L=new We;L.viewport=new ae;const w=[A,L],M=new Ch;let D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let it=b[K];return it===void 0&&(it=new ua,b[K]=it),it.getTargetRaySpace()},this.getControllerGrip=function(K){let it=b[K];return it===void 0&&(it=new ua,b[K]=it),it.getGripSpace()},this.getHand=function(K){let it=b[K];return it===void 0&&(it=new ua,b[K]=it),it.getHandSpace()};function N(K){const it=_.indexOf(K.inputSource);if(it===-1)return;const ft=b[it];ft!==void 0&&(ft.update(K.inputSource,K.frame,c||r),ft.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){n.removeEventListener("select",N),n.removeEventListener("selectstart",N),n.removeEventListener("selectend",N),n.removeEventListener("squeeze",N),n.removeEventListener("squeezestart",N),n.removeEventListener("squeezeend",N),n.removeEventListener("end",V),n.removeEventListener("inputsourceschange",W);for(let K=0;K<b.length;K++){const it=_[K];it!==null&&(_[K]=null,b[K].disconnect(it))}D=null,F=null,v.reset(),t.setRenderTarget(f),p=null,u=null,d=null,n=null,S=null,Yt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(K){if(n=K,n!==null){if(f=t.getRenderTarget(),n.addEventListener("select",N),n.addEventListener("selectstart",N),n.addEventListener("selectend",N),n.addEventListener("squeeze",N),n.addEventListener("squeezestart",N),n.addEventListener("squeezeend",N),n.addEventListener("end",V),n.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(C),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,rt=null,Et=null;m.depth&&(Et=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=m.stencil?Tn:Mn,rt=m.stencil?wn:tn);const Qt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:s};d=new XRWebGLBinding(n,e),u=d.createProjectionLayer(Qt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new li(u.textureWidth,u.textureHeight,{format:ri,type:Ai,depthTexture:new Pl(u.textureWidth,u.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ft={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,e,ft),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new li(p.framebufferWidth,p.framebufferHeight,{format:ri,type:Ai,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await n.requestReferenceSpace(o),Yt.setContext(n),Yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W(K){for(let it=0;it<K.removed.length;it++){const ft=K.removed[it],rt=_.indexOf(ft);rt>=0&&(_[rt]=null,b[rt].disconnect(ft))}for(let it=0;it<K.added.length;it++){const ft=K.added[it];let rt=_.indexOf(ft);if(rt===-1){for(let Qt=0;Qt<b.length;Qt++)if(Qt>=_.length){_.push(ft),rt=Qt;break}else if(_[Qt]===null){_[Qt]=ft,rt=Qt;break}if(rt===-1)break}const Et=b[rt];Et&&Et.connect(ft)}}const Y=new P,j=new P;function X(K,it,ft){Y.setFromMatrixPosition(it.matrixWorld),j.setFromMatrixPosition(ft.matrixWorld);const rt=Y.distanceTo(j),Et=it.projectionMatrix.elements,Qt=ft.projectionMatrix.elements,Lt=Et[14]/(Et[10]-1),ve=Et[14]/(Et[10]+1),pe=(Et[9]+1)/Et[5],Gt=(Et[9]-1)/Et[5],I=(Et[8]-1)/Et[0],qe=(Qt[8]+1)/Qt[0],Vt=Lt*I,Wt=Lt*qe,bt=rt/(-I+qe),ce=bt*-I;if(it.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ce),K.translateZ(bt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Et[10]===-1)K.projectionMatrix.copy(it.projectionMatrix),K.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const St=Lt+bt,T=ve+bt,x=Vt-ce,z=Wt+(rt-ce),Z=pe*ve/T*St,Q=Gt*ve/T*St;K.projectionMatrix.makePerspective(x,z,Z,Q,St,T),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function nt(K,it){it===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(it.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(n===null)return;let it=K.near,ft=K.far;v.texture!==null&&(v.depthNear>0&&(it=v.depthNear),v.depthFar>0&&(ft=v.depthFar)),M.near=L.near=A.near=it,M.far=L.far=A.far=ft,(D!==M.near||F!==M.far)&&(n.updateRenderState({depthNear:M.near,depthFar:M.far}),D=M.near,F=M.far),A.layers.mask=K.layers.mask|2,L.layers.mask=K.layers.mask|4,M.layers.mask=A.layers.mask|L.layers.mask;const rt=K.parent,Et=M.cameras;nt(M,rt);for(let Qt=0;Qt<Et.length;Qt++)nt(Et[Qt],rt);Et.length===2?X(M,A,L):M.projectionMatrix.copy(A.projectionMatrix),at(K,M,rt)};function at(K,it,ft){ft===null?K.matrix.copy(it.matrixWorld):(K.matrix.copy(ft.matrixWorld),K.matrix.invert(),K.matrix.multiply(it.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(it.projectionMatrix),K.projectionMatrixInverse.copy(it.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=lr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let pt=null;function Ut(K,it){if(h=it.getViewerPose(c||r),g=it,h!==null){const ft=h.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let rt=!1;ft.length!==M.cameras.length&&(M.cameras.length=0,rt=!0);for(let Lt=0;Lt<ft.length;Lt++){const ve=ft[Lt];let pe=null;if(p!==null)pe=p.getViewport(ve);else{const I=d.getViewSubImage(u,ve);pe=I.viewport,Lt===0&&(t.setRenderTargetTextures(S,I.colorTexture,u.ignoreDepthValues?void 0:I.depthStencilTexture),t.setRenderTarget(S))}let Gt=w[Lt];Gt===void 0&&(Gt=new We,Gt.layers.enable(Lt),Gt.viewport=new ae,w[Lt]=Gt),Gt.matrix.fromArray(ve.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(ve.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(pe.x,pe.y,pe.width,pe.height),Lt===0&&(M.matrix.copy(Gt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),rt===!0&&M.cameras.push(Gt)}const Et=n.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&d){const Lt=d.getDepthInformation(ft[0]);Lt&&Lt.isValid&&Lt.texture&&v.init(t,Lt,n.renderState)}}for(let ft=0;ft<b.length;ft++){const rt=_[ft],Et=b[ft];rt!==null&&Et!==void 0&&Et.update(rt,it,c||r)}pt&&pt(K,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),g=null}const Yt=new Il;Yt.setAnimationLoop(Ut),this.setAnimationLoop=function(K){pt=K},this.dispose=function(){}}}const Wi=new ui,um=new de;function fm(a,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Tl(a)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function n(m,f,S,b,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),d(m,f)):f.isMeshPhongMaterial?(s(m,f),h(m,f)):f.isMeshStandardMaterial?(s(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),v(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,S,b):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===ze&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===ze&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const S=t.get(f),b=S.envMap,_=S.envMapRotation;b&&(m.envMap.value=b,Wi.copy(_),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),m.envMapRotation.value.setFromMatrix4(um.makeRotationFromEuler(Wi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,S,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*S,m.scale.value=b*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,S){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ze&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const S=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function pm(a,t,e,i){let n={},s={},r=[];const o=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,b){const _=b.program;i.uniformBlockBinding(S,_)}function c(S,b){let _=n[S.id];_===void 0&&(g(S),_=h(S),n[S.id]=_,S.addEventListener("dispose",m));const C=b.program;i.updateUBOMapping(S,C);const R=t.render.frame;s[S.id]!==R&&(u(S),s[S.id]=R)}function h(S){const b=d();S.__bindingPointIndex=b;const _=a.createBuffer(),C=S.__size,R=S.usage;return a.bindBuffer(a.UNIFORM_BUFFER,_),a.bufferData(a.UNIFORM_BUFFER,C,R),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,b,_),_}function d(){for(let S=0;S<o;S++)if(r.indexOf(S)===-1)return r.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){const b=n[S.id],_=S.uniforms,C=S.__cache;a.bindBuffer(a.UNIFORM_BUFFER,b);for(let R=0,A=_.length;R<A;R++){const L=Array.isArray(_[R])?_[R]:[_[R]];for(let w=0,M=L.length;w<M;w++){const D=L[w];if(p(D,R,w,C)===!0){const F=D.__offset,N=Array.isArray(D.value)?D.value:[D.value];let V=0;for(let W=0;W<N.length;W++){const Y=N[W],j=v(Y);typeof Y=="number"||typeof Y=="boolean"?(D.__data[0]=Y,a.bufferSubData(a.UNIFORM_BUFFER,F+V,D.__data)):Y.isMatrix3?(D.__data[0]=Y.elements[0],D.__data[1]=Y.elements[1],D.__data[2]=Y.elements[2],D.__data[3]=0,D.__data[4]=Y.elements[3],D.__data[5]=Y.elements[4],D.__data[6]=Y.elements[5],D.__data[7]=0,D.__data[8]=Y.elements[6],D.__data[9]=Y.elements[7],D.__data[10]=Y.elements[8],D.__data[11]=0):(Y.toArray(D.__data,V),V+=j.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,F,D.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function p(S,b,_,C){const R=S.value,A=b+"_"+_;if(C[A]===void 0)return typeof R=="number"||typeof R=="boolean"?C[A]=R:C[A]=R.clone(),!0;{const L=C[A];if(typeof R=="number"||typeof R=="boolean"){if(L!==R)return C[A]=R,!0}else if(L.equals(R)===!1)return L.copy(R),!0}return!1}function g(S){const b=S.uniforms;let _=0;const C=16;for(let A=0,L=b.length;A<L;A++){const w=Array.isArray(b[A])?b[A]:[b[A]];for(let M=0,D=w.length;M<D;M++){const F=w[M],N=Array.isArray(F.value)?F.value:[F.value];for(let V=0,W=N.length;V<W;V++){const Y=N[V],j=v(Y),X=_%C,nt=X%j.boundary,at=X+nt;_+=nt,at!==0&&C-at<j.storage&&(_+=C-at),F.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=j.storage}}}const R=_%C;return R>0&&(_+=C-R),S.__size=_,S.__cache={},this}function v(S){const b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function m(S){const b=S.target;b.removeEventListener("dispose",m);const _=r.indexOf(b.__bindingPointIndex);r.splice(_,1),a.deleteBuffer(n[b.id]),delete n[b.id],delete s[b.id]}function f(){for(const S in n)a.deleteBuffer(n[S]);r=[],n={},s={}}return{bind:l,update:c,dispose:f}}class mm{constructor(t={}){const{canvas:e=Hc(),context:i=null,depth:n=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,f=null;const S=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=De,this.toneMapping=Ui,this.toneMappingExposure=1;const _=this;let C=!1,R=0,A=0,L=null,w=-1,M=null;const D=new ae,F=new ae;let N=null;const V=new Mt(0);let W=0,Y=e.width,j=e.height,X=1,nt=null,at=null;const pt=new ae(0,0,Y,j),Ut=new ae(0,0,Y,j);let Yt=!1;const K=new wr;let it=!1,ft=!1;this.transmissionResolutionScale=1;const rt=new de,Et=new de,Qt=new P,Lt=new ae,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pe=!1;function Gt(){return L===null?X:1}let I=i;function qe(E,O){return e.getContext(E,O)}try{const E={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${pr}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",dt,!1),I===null){const O="webgl2";if(I=qe(O,E),I===null)throw qe(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Vt,Wt,bt,ce,St,T,x,z,Z,Q,$,yt,ct,gt,qt,et,vt,Pt,Dt,_t,Xt,Bt,oe,U;function ot(){Vt=new wf(I),Vt.init(),Bt=new om(I,Vt),Wt=new _f(I,Vt,t,Bt),bt=new am(I,Vt),Wt.reverseDepthBuffer&&u&&bt.buffers.depth.setReversed(!0),ce=new Rf(I),St=new Yp,T=new rm(I,Vt,bt,St,Wt,Bt,ce),x=new Mf(_),z=new bf(_),Z=new Ih(I),oe=new gf(I,Z),Q=new Tf(I,Z,ce,oe),$=new Pf(I,Q,Z,ce),Dt=new Cf(I,Wt,T),et=new xf(St),yt=new Xp(_,x,z,Vt,Wt,oe,et),ct=new fm(_,St),gt=new Kp,qt=new tm(Vt),Pt=new mf(_,x,z,bt,$,p,l),vt=new nm(_,$,Wt),U=new pm(I,ce,Wt,bt),_t=new vf(I,Vt,ce),Xt=new Af(I,Vt,ce),ce.programs=yt.programs,_.capabilities=Wt,_.extensions=Vt,_.properties=St,_.renderLists=gt,_.shadowMap=vt,_.state=bt,_.info=ce}ot();const q=new dm(_,I);this.xr=q,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const E=Vt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Vt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(E){E!==void 0&&(X=E,this.setSize(Y,j,!1))},this.getSize=function(E){return E.set(Y,j)},this.setSize=function(E,O,H=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=E,j=O,e.width=Math.floor(E*X),e.height=Math.floor(O*X),H===!0&&(e.style.width=E+"px",e.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(Y*X,j*X).floor()},this.setDrawingBufferSize=function(E,O,H){Y=E,j=O,X=H,e.width=Math.floor(E*H),e.height=Math.floor(O*H),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(pt)},this.setViewport=function(E,O,H,G){E.isVector4?pt.set(E.x,E.y,E.z,E.w):pt.set(E,O,H,G),bt.viewport(D.copy(pt).multiplyScalar(X).round())},this.getScissor=function(E){return E.copy(Ut)},this.setScissor=function(E,O,H,G){E.isVector4?Ut.set(E.x,E.y,E.z,E.w):Ut.set(E,O,H,G),bt.scissor(F.copy(Ut).multiplyScalar(X).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(E){bt.setScissorTest(Yt=E)},this.setOpaqueSort=function(E){nt=E},this.setTransparentSort=function(E){at=E},this.getClearColor=function(E){return E.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,H=!0){let G=0;if(E){let k=!1;if(L!==null){const tt=L.texture.format;k=tt===yr||tt===Mr||tt===xr}if(k){const tt=L.texture.type,lt=tt===Ai||tt===tn||tt===qn||tt===wn||tt===vr||tt===_r,mt=Pt.getClearColor(),xt=Pt.getClearAlpha(),It=mt.r,Ft=mt.g,wt=mt.b;lt?(g[0]=It,g[1]=Ft,g[2]=wt,g[3]=xt,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=It,v[1]=Ft,v[2]=wt,v[3]=xt,I.clearBufferiv(I.COLOR,0,v))}else G|=I.COLOR_BUFFER_BIT}O&&(G|=I.DEPTH_BUFFER_BIT),H&&(G|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Pt.dispose(),gt.dispose(),qt.dispose(),St.dispose(),x.dispose(),z.dispose(),$.dispose(),oe.dispose(),U.dispose(),yt.dispose(),q.dispose(),q.removeEventListener("sessionstart",Lr),q.removeEventListener("sessionend",Dr),Oi.stop()};function J(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const E=ce.autoReset,O=vt.enabled,H=vt.autoUpdate,G=vt.needsUpdate,k=vt.type;ot(),ce.autoReset=E,vt.enabled=O,vt.autoUpdate=H,vt.needsUpdate=G,vt.type=k}function dt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Nt(E){const O=E.target;O.removeEventListener("dispose",Nt),me(O)}function me(E){Ce(E),St.remove(E)}function Ce(E){const O=St.get(E).programs;O!==void 0&&(O.forEach(function(H){yt.releaseProgram(H)}),E.isShaderMaterial&&yt.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,H,G,k,tt){O===null&&(O=ve);const lt=k.isMesh&&k.matrixWorld.determinant()<0,mt=Wl(E,O,H,G,k);bt.setMaterial(G,lt);let xt=H.index,It=1;if(G.wireframe===!0){if(xt=Q.getWireframeAttribute(H),xt===void 0)return;It=2}const Ft=H.drawRange,wt=H.attributes.position;let Kt=Ft.start*It,ee=(Ft.start+Ft.count)*It;tt!==null&&(Kt=Math.max(Kt,tt.start*It),ee=Math.min(ee,(tt.start+tt.count)*It)),xt!==null?(Kt=Math.max(Kt,0),ee=Math.min(ee,xt.count)):wt!=null&&(Kt=Math.max(Kt,0),ee=Math.min(ee,wt.count));const _e=ee-Kt;if(_e<0||_e===1/0)return;oe.setup(k,G,mt,H,xt);let ge,jt=_t;if(xt!==null&&(ge=Z.get(xt),jt=Xt,jt.setIndex(ge)),k.isMesh)G.wireframe===!0?(bt.setLineWidth(G.wireframeLinewidth*Gt()),jt.setMode(I.LINES)):jt.setMode(I.TRIANGLES);else if(k.isLine){let Rt=G.linewidth;Rt===void 0&&(Rt=1),bt.setLineWidth(Rt*Gt()),k.isLineSegments?jt.setMode(I.LINES):k.isLineLoop?jt.setMode(I.LINE_LOOP):jt.setMode(I.LINE_STRIP)}else k.isPoints?jt.setMode(I.POINTS):k.isSprite&&jt.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Yi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),jt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))jt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Rt=k._multiDrawStarts,Ae=k._multiDrawCounts,ie=k._multiDrawCount,ei=xt?Z.get(xt).bytesPerElement:1,en=St.get(G).currentProgram.getUniforms();for(let He=0;He<ie;He++)en.setValue(I,"_gl_DrawID",He),jt.render(Rt[He]/ei,Ae[He])}else if(k.isInstancedMesh)jt.renderInstances(Kt,_e,k.count);else if(H.isInstancedBufferGeometry){const Rt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ae=Math.min(H.instanceCount,Rt);jt.renderInstances(Kt,_e,Ae)}else jt.render(Kt,_e)};function ne(E,O,H){E.transparent===!0&&E.side===fe&&E.forceSinglePass===!1?(E.side=ze,E.needsUpdate=!0,is(E,O,H),E.side=Ni,E.needsUpdate=!0,is(E,O,H),E.side=fe):is(E,O,H)}this.compile=function(E,O,H=null){H===null&&(H=E),f=qt.get(H),f.init(O),b.push(f),H.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),E!==H&&E.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(f.pushLight(k),k.castShadow&&f.pushShadow(k))}),f.setupLights();const G=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const tt=k.material;if(tt)if(Array.isArray(tt))for(let lt=0;lt<tt.length;lt++){const mt=tt[lt];ne(mt,H,k),G.add(mt)}else ne(tt,H,k),G.add(tt)}),f=b.pop(),G},this.compileAsync=function(E,O,H=null){const G=this.compile(E,O,H);return new Promise(k=>{function tt(){if(G.forEach(function(lt){St.get(lt).currentProgram.isReady()&&G.delete(lt)}),G.size===0){k(E);return}setTimeout(tt,10)}Vt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let ti=null;function mi(E){ti&&ti(E)}function Lr(){Oi.stop()}function Dr(){Oi.start()}const Oi=new Il;Oi.setAnimationLoop(mi),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(E){ti=E,q.setAnimationLoop(E),E===null?Oi.stop():Oi.start()},q.addEventListener("sessionstart",Lr),q.addEventListener("sessionend",Dr),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(O),O=q.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,O,L),f=qt.get(E,b.length),f.init(O),b.push(f),Et.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),K.setFromProjectionMatrix(Et),ft=this.localClippingEnabled,it=et.init(this.clippingPlanes,ft),m=gt.get(E,S.length),m.init(),S.push(m),q.enabled===!0&&q.isPresenting===!0){const tt=_.xr.getDepthSensingMesh();tt!==null&&Gs(tt,O,-1/0,_.sortObjects)}Gs(E,O,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(nt,at),pe=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,pe&&Pt.addToRenderList(m,E),this.info.render.frame++,it===!0&&et.beginShadows();const H=f.state.shadowsArray;vt.render(H,E,O),it===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,k=m.transmissive;if(f.setupLights(),O.isArrayCamera){const tt=O.cameras;if(k.length>0)for(let lt=0,mt=tt.length;lt<mt;lt++){const xt=tt[lt];Fr(G,k,E,xt)}pe&&Pt.render(E);for(let lt=0,mt=tt.length;lt<mt;lt++){const xt=tt[lt];Ir(m,E,xt,xt.viewport)}}else k.length>0&&Fr(G,k,E,O),pe&&Pt.render(E),Ir(m,E,O);L!==null&&A===0&&(T.updateMultisampleRenderTarget(L),T.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(_,E,O),oe.resetDefaultState(),w=-1,M=null,b.pop(),b.length>0?(f=b[b.length-1],it===!0&&et.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Gs(E,O,H,G){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||K.intersectsSprite(E)){G&&Lt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Et);const lt=$.update(E),mt=E.material;mt.visible&&m.push(E,lt,mt,H,Lt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||K.intersectsObject(E))){const lt=$.update(E),mt=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Lt.copy(E.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Lt.copy(lt.boundingSphere.center)),Lt.applyMatrix4(E.matrixWorld).applyMatrix4(Et)),Array.isArray(mt)){const xt=lt.groups;for(let It=0,Ft=xt.length;It<Ft;It++){const wt=xt[It],Kt=mt[wt.materialIndex];Kt&&Kt.visible&&m.push(E,lt,Kt,H,Lt.z,wt)}}else mt.visible&&m.push(E,lt,mt,H,Lt.z,null)}}const tt=E.children;for(let lt=0,mt=tt.length;lt<mt;lt++)Gs(tt[lt],O,H,G)}function Ir(E,O,H,G){const k=E.opaque,tt=E.transmissive,lt=E.transparent;f.setupLightsView(H),it===!0&&et.setGlobalState(_.clippingPlanes,H),G&&bt.viewport(D.copy(G)),k.length>0&&es(k,O,H),tt.length>0&&es(tt,O,H),lt.length>0&&es(lt,O,H),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Fr(E,O,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[G.id]===void 0&&(f.state.transmissionRenderTarget[G.id]=new li(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?wi:Ai,minFilter:Ji,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));const tt=f.state.transmissionRenderTarget[G.id],lt=G.viewport||D;tt.setSize(lt.z*_.transmissionResolutionScale,lt.w*_.transmissionResolutionScale);const mt=_.getRenderTarget();_.setRenderTarget(tt),_.getClearColor(V),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),pe&&Pt.render(H);const xt=_.toneMapping;_.toneMapping=Ui;const It=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),f.setupLightsView(G),it===!0&&et.setGlobalState(_.clippingPlanes,G),es(E,H,G),T.updateMultisampleRenderTarget(tt),T.updateRenderTargetMipmap(tt),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let wt=0,Kt=O.length;wt<Kt;wt++){const ee=O[wt],_e=ee.object,ge=ee.geometry,jt=ee.material,Rt=ee.group;if(jt.side===fe&&_e.layers.test(G.layers)){const Ae=jt.side;jt.side=ze,jt.needsUpdate=!0,Ur(_e,H,G,ge,jt,Rt),jt.side=Ae,jt.needsUpdate=!0,Ft=!0}}Ft===!0&&(T.updateMultisampleRenderTarget(tt),T.updateRenderTargetMipmap(tt))}_.setRenderTarget(mt),_.setClearColor(V,W),It!==void 0&&(G.viewport=It),_.toneMapping=xt}function es(E,O,H){const G=O.isScene===!0?O.overrideMaterial:null;for(let k=0,tt=E.length;k<tt;k++){const lt=E[k],mt=lt.object,xt=lt.geometry,It=G===null?lt.material:G,Ft=lt.group;mt.layers.test(H.layers)&&Ur(mt,O,H,xt,It,Ft)}}function Ur(E,O,H,G,k,tt){E.onBeforeRender(_,O,H,G,k,tt),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(_,O,H,G,E,tt),k.transparent===!0&&k.side===fe&&k.forceSinglePass===!1?(k.side=ze,k.needsUpdate=!0,_.renderBufferDirect(H,O,G,k,E,tt),k.side=Ni,k.needsUpdate=!0,_.renderBufferDirect(H,O,G,k,E,tt),k.side=fe):_.renderBufferDirect(H,O,G,k,E,tt),E.onAfterRender(_,O,H,G,k,tt)}function is(E,O,H){O.isScene!==!0&&(O=ve);const G=St.get(E),k=f.state.lights,tt=f.state.shadowsArray,lt=k.state.version,mt=yt.getParameters(E,k.state,tt,O,H),xt=yt.getProgramCacheKey(mt);let It=G.programs;G.environment=E.isMeshStandardMaterial?O.environment:null,G.fog=O.fog,G.envMap=(E.isMeshStandardMaterial?z:x).get(E.envMap||G.environment),G.envMapRotation=G.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,It===void 0&&(E.addEventListener("dispose",Nt),It=new Map,G.programs=It);let Ft=It.get(xt);if(Ft!==void 0){if(G.currentProgram===Ft&&G.lightsStateVersion===lt)return Or(E,mt),Ft}else mt.uniforms=yt.getUniforms(E),E.onBeforeCompile(mt,_),Ft=yt.acquireProgram(mt,xt),It.set(xt,Ft),G.uniforms=mt.uniforms;const wt=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(wt.clippingPlanes=et.uniform),Or(E,mt),G.needsLights=Yl(E),G.lightsStateVersion=lt,G.needsLights&&(wt.ambientLightColor.value=k.state.ambient,wt.lightProbe.value=k.state.probe,wt.directionalLights.value=k.state.directional,wt.directionalLightShadows.value=k.state.directionalShadow,wt.spotLights.value=k.state.spot,wt.spotLightShadows.value=k.state.spotShadow,wt.rectAreaLights.value=k.state.rectArea,wt.ltc_1.value=k.state.rectAreaLTC1,wt.ltc_2.value=k.state.rectAreaLTC2,wt.pointLights.value=k.state.point,wt.pointLightShadows.value=k.state.pointShadow,wt.hemisphereLights.value=k.state.hemi,wt.directionalShadowMap.value=k.state.directionalShadowMap,wt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,wt.spotShadowMap.value=k.state.spotShadowMap,wt.spotLightMatrix.value=k.state.spotLightMatrix,wt.spotLightMap.value=k.state.spotLightMap,wt.pointShadowMap.value=k.state.pointShadowMap,wt.pointShadowMatrix.value=k.state.pointShadowMatrix),G.currentProgram=Ft,G.uniformsList=null,Ft}function Nr(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=Fs.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function Or(E,O){const H=St.get(E);H.outputColorSpace=O.outputColorSpace,H.batching=O.batching,H.batchingColor=O.batchingColor,H.instancing=O.instancing,H.instancingColor=O.instancingColor,H.instancingMorph=O.instancingMorph,H.skinning=O.skinning,H.morphTargets=O.morphTargets,H.morphNormals=O.morphNormals,H.morphColors=O.morphColors,H.morphTargetsCount=O.morphTargetsCount,H.numClippingPlanes=O.numClippingPlanes,H.numIntersection=O.numClipIntersection,H.vertexAlphas=O.vertexAlphas,H.vertexTangents=O.vertexTangents,H.toneMapping=O.toneMapping}function Wl(E,O,H,G,k){O.isScene!==!0&&(O=ve),T.resetTextureUnits();const tt=O.fog,lt=G.isMeshStandardMaterial?O.environment:null,mt=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:An,xt=(G.isMeshStandardMaterial?z:x).get(G.envMap||lt),It=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ft=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),wt=!!H.morphAttributes.position,Kt=!!H.morphAttributes.normal,ee=!!H.morphAttributes.color;let _e=Ui;G.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(_e=_.toneMapping);const ge=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,jt=ge!==void 0?ge.length:0,Rt=St.get(G),Ae=f.state.lights;if(it===!0&&(ft===!0||E!==M)){const Fe=E===M&&G.id===w;et.setState(G,E,Fe)}let ie=!1;G.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==Ae.state.version||Rt.outputColorSpace!==mt||k.isBatchedMesh&&Rt.batching===!1||!k.isBatchedMesh&&Rt.batching===!0||k.isBatchedMesh&&Rt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Rt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Rt.instancing===!1||!k.isInstancedMesh&&Rt.instancing===!0||k.isSkinnedMesh&&Rt.skinning===!1||!k.isSkinnedMesh&&Rt.skinning===!0||k.isInstancedMesh&&Rt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Rt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Rt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Rt.instancingMorph===!1&&k.morphTexture!==null||Rt.envMap!==xt||G.fog===!0&&Rt.fog!==tt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==et.numPlanes||Rt.numIntersection!==et.numIntersection)||Rt.vertexAlphas!==It||Rt.vertexTangents!==Ft||Rt.morphTargets!==wt||Rt.morphNormals!==Kt||Rt.morphColors!==ee||Rt.toneMapping!==_e||Rt.morphTargetsCount!==jt)&&(ie=!0):(ie=!0,Rt.__version=G.version);let ei=Rt.currentProgram;ie===!0&&(ei=is(G,O,k));let en=!1,He=!1,Nn=!1;const ue=ei.getUniforms(),Ke=Rt.uniforms;if(bt.useProgram(ei.program)&&(en=!0,He=!0,Nn=!0),G.id!==w&&(w=G.id,He=!0),en||M!==E){bt.buffers.depth.getReversed()?(rt.copy(E.projectionMatrix),Vc(rt),Wc(rt),ue.setValue(I,"projectionMatrix",rt)):ue.setValue(I,"projectionMatrix",E.projectionMatrix),ue.setValue(I,"viewMatrix",E.matrixWorldInverse);const Oe=ue.map.cameraPosition;Oe!==void 0&&Oe.setValue(I,Qt.setFromMatrixPosition(E.matrixWorld)),Wt.logarithmicDepthBuffer&&ue.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ue.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,He=!0,Nn=!0)}if(k.isSkinnedMesh){ue.setOptional(I,k,"bindMatrix"),ue.setOptional(I,k,"bindMatrixInverse");const Fe=k.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),ue.setValue(I,"boneTexture",Fe.boneTexture,T))}k.isBatchedMesh&&(ue.setOptional(I,k,"batchingTexture"),ue.setValue(I,"batchingTexture",k._matricesTexture,T),ue.setOptional(I,k,"batchingIdTexture"),ue.setValue(I,"batchingIdTexture",k._indirectTexture,T),ue.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&ue.setValue(I,"batchingColorTexture",k._colorsTexture,T));const $e=H.morphAttributes;if(($e.position!==void 0||$e.normal!==void 0||$e.color!==void 0)&&Dt.update(k,H,ei),(He||Rt.receiveShadow!==k.receiveShadow)&&(Rt.receiveShadow=k.receiveShadow,ue.setValue(I,"receiveShadow",k.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Ke.envMap.value=xt,Ke.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&O.environment!==null&&(Ke.envMapIntensity.value=O.environmentIntensity),He&&(ue.setValue(I,"toneMappingExposure",_.toneMappingExposure),Rt.needsLights&&Xl(Ke,Nn),tt&&G.fog===!0&&ct.refreshFogUniforms(Ke,tt),ct.refreshMaterialUniforms(Ke,G,X,j,f.state.transmissionRenderTarget[E.id]),Fs.upload(I,Nr(Rt),Ke,T)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Fs.upload(I,Nr(Rt),Ke,T),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ue.setValue(I,"center",k.center),ue.setValue(I,"modelViewMatrix",k.modelViewMatrix),ue.setValue(I,"normalMatrix",k.normalMatrix),ue.setValue(I,"modelMatrix",k.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Fe=G.uniformsGroups;for(let Oe=0,Vs=Fe.length;Oe<Vs;Oe++){const Bi=Fe[Oe];U.update(Bi,ei),U.bind(Bi,ei)}}return ei}function Xl(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Yl(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,O,H){St.get(E.texture).__webglTexture=O,St.get(E.depthTexture).__webglTexture=H;const G=St.get(E);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||Vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,O){const H=St.get(E);H.__webglFramebuffer=O,H.__useDefaultFramebuffer=O===void 0};const ql=I.createFramebuffer();this.setRenderTarget=function(E,O=0,H=0){L=E,R=O,A=H;let G=!0,k=null,tt=!1,lt=!1;if(E){const xt=St.get(E);if(xt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(I.FRAMEBUFFER,null),G=!1;else if(xt.__webglFramebuffer===void 0)T.setupRenderTarget(E);else if(xt.__hasExternalTextures)T.rebindTextures(E,St.get(E.texture).__webglTexture,St.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const wt=E.depthTexture;if(xt.__boundDepthTexture!==wt){if(wt!==null&&St.has(wt)&&(E.width!==wt.image.width||E.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(E)}}const It=E.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(lt=!0);const Ft=St.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ft[O])?k=Ft[O][H]:k=Ft[O],tt=!0):E.samples>0&&T.useMultisampledRTT(E)===!1?k=St.get(E).__webglMultisampledFramebuffer:Array.isArray(Ft)?k=Ft[H]:k=Ft,D.copy(E.viewport),F.copy(E.scissor),N=E.scissorTest}else D.copy(pt).multiplyScalar(X).floor(),F.copy(Ut).multiplyScalar(X).floor(),N=Yt;if(H!==0&&(k=ql),bt.bindFramebuffer(I.FRAMEBUFFER,k)&&G&&bt.drawBuffers(E,k),bt.viewport(D),bt.scissor(F),bt.setScissorTest(N),tt){const xt=St.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,xt.__webglTexture,H)}else if(lt){const xt=St.get(E.texture),It=O;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,xt.__webglTexture,H,It)}else if(E!==null&&H!==0){const xt=St.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,xt.__webglTexture,H)}w=-1},this.readRenderTargetPixels=function(E,O,H,G,k,tt,lt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=St.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&lt!==void 0&&(mt=mt[lt]),mt){bt.bindFramebuffer(I.FRAMEBUFFER,mt);try{const xt=E.texture,It=xt.format,Ft=xt.type;if(!Wt.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-G&&H>=0&&H<=E.height-k&&I.readPixels(O,H,G,k,Bt.convert(It),Bt.convert(Ft),tt)}finally{const xt=L!==null?St.get(L).__webglFramebuffer:null;bt.bindFramebuffer(I.FRAMEBUFFER,xt)}}},this.readRenderTargetPixelsAsync=async function(E,O,H,G,k,tt,lt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=St.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&lt!==void 0&&(mt=mt[lt]),mt){const xt=E.texture,It=xt.format,Ft=xt.type;if(!Wt.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=E.width-G&&H>=0&&H<=E.height-k){bt.bindFramebuffer(I.FRAMEBUFFER,mt);const wt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,wt),I.bufferData(I.PIXEL_PACK_BUFFER,tt.byteLength,I.STREAM_READ),I.readPixels(O,H,G,k,Bt.convert(It),Bt.convert(Ft),0);const Kt=L!==null?St.get(L).__webglFramebuffer:null;bt.bindFramebuffer(I.FRAMEBUFFER,Kt);const ee=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Gc(I,ee,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,wt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,tt),I.deleteBuffer(wt),I.deleteSync(ee),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,O=null,H=0){E.isTexture!==!0&&(Yi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,E=arguments[1]);const G=Math.pow(2,-H),k=Math.floor(E.image.width*G),tt=Math.floor(E.image.height*G),lt=O!==null?O.x:0,mt=O!==null?O.y:0;T.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,H,0,0,lt,mt,k,tt),bt.unbindTexture()};const Kl=I.createFramebuffer(),$l=I.createFramebuffer();this.copyTextureToTexture=function(E,O,H=null,G=null,k=0,tt=null){E.isTexture!==!0&&(Yi("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,E=arguments[1],O=arguments[2],tt=arguments[3]||0,H=null),tt===null&&(k!==0?(Yi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=k,k=0):tt=0);let lt,mt,xt,It,Ft,wt,Kt,ee,_e;const ge=E.isCompressedTexture?E.mipmaps[tt]:E.image;if(H!==null)lt=H.max.x-H.min.x,mt=H.max.y-H.min.y,xt=H.isBox3?H.max.z-H.min.z:1,It=H.min.x,Ft=H.min.y,wt=H.isBox3?H.min.z:0;else{const $e=Math.pow(2,-k);lt=Math.floor(ge.width*$e),mt=Math.floor(ge.height*$e),E.isDataArrayTexture?xt=ge.depth:E.isData3DTexture?xt=Math.floor(ge.depth*$e):xt=1,It=0,Ft=0,wt=0}G!==null?(Kt=G.x,ee=G.y,_e=G.z):(Kt=0,ee=0,_e=0);const jt=Bt.convert(O.format),Rt=Bt.convert(O.type);let Ae;O.isData3DTexture?(T.setTexture3D(O,0),Ae=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(T.setTexture2DArray(O,0),Ae=I.TEXTURE_2D_ARRAY):(T.setTexture2D(O,0),Ae=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);const ie=I.getParameter(I.UNPACK_ROW_LENGTH),ei=I.getParameter(I.UNPACK_IMAGE_HEIGHT),en=I.getParameter(I.UNPACK_SKIP_PIXELS),He=I.getParameter(I.UNPACK_SKIP_ROWS),Nn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ge.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ge.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,It),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ft),I.pixelStorei(I.UNPACK_SKIP_IMAGES,wt);const ue=E.isDataArrayTexture||E.isData3DTexture,Ke=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){const $e=St.get(E),Fe=St.get(O),Oe=St.get($e.__renderTarget),Vs=St.get(Fe.__renderTarget);bt.bindFramebuffer(I.READ_FRAMEBUFFER,Oe.__webglFramebuffer),bt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Vs.__webglFramebuffer);for(let Bi=0;Bi<xt;Bi++)ue&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,St.get(E).__webglTexture,k,wt+Bi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,St.get(O).__webglTexture,tt,_e+Bi)),I.blitFramebuffer(It,Ft,lt,mt,Kt,ee,lt,mt,I.DEPTH_BUFFER_BIT,I.NEAREST);bt.bindFramebuffer(I.READ_FRAMEBUFFER,null),bt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(k!==0||E.isRenderTargetTexture||St.has(E)){const $e=St.get(E),Fe=St.get(O);bt.bindFramebuffer(I.READ_FRAMEBUFFER,Kl),bt.bindFramebuffer(I.DRAW_FRAMEBUFFER,$l);for(let Oe=0;Oe<xt;Oe++)ue?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,$e.__webglTexture,k,wt+Oe):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,$e.__webglTexture,k),Ke?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Fe.__webglTexture,tt,_e+Oe):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Fe.__webglTexture,tt),k!==0?I.blitFramebuffer(It,Ft,lt,mt,Kt,ee,lt,mt,I.COLOR_BUFFER_BIT,I.NEAREST):Ke?I.copyTexSubImage3D(Ae,tt,Kt,ee,_e+Oe,It,Ft,lt,mt):I.copyTexSubImage2D(Ae,tt,Kt,ee,It,Ft,lt,mt);bt.bindFramebuffer(I.READ_FRAMEBUFFER,null),bt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ke?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Ae,tt,Kt,ee,_e,lt,mt,xt,jt,Rt,ge.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(Ae,tt,Kt,ee,_e,lt,mt,xt,jt,ge.data):I.texSubImage3D(Ae,tt,Kt,ee,_e,lt,mt,xt,jt,Rt,ge):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,tt,Kt,ee,lt,mt,jt,Rt,ge.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,tt,Kt,ee,ge.width,ge.height,jt,ge.data):I.texSubImage2D(I.TEXTURE_2D,tt,Kt,ee,lt,mt,jt,Rt,ge);I.pixelStorei(I.UNPACK_ROW_LENGTH,ie),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ei),I.pixelStorei(I.UNPACK_SKIP_PIXELS,en),I.pixelStorei(I.UNPACK_SKIP_ROWS,He),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Nn),tt===0&&O.generateMipmaps&&I.generateMipmap(Ae),bt.unbindTexture()},this.copyTextureToTexture3D=function(E,O,H=null,G=null,k=0){return E.isTexture!==!0&&(Yi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,G=arguments[1]||null,E=arguments[2],O=arguments[3],k=arguments[4]||0),Yi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,O,H,G,k)},this.initRenderTarget=function(E){St.get(E).__webglFramebuffer===void 0&&T.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?T.setTextureCube(E,0):E.isData3DTexture?T.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?T.setTexture2DArray(E,0):T.setTexture2D(E,0),bt.unbindTexture()},this.resetState=function(){R=0,A=0,L=null,bt.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}}const Bl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Un{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const gm=new Dl(-1,1,1,-1,0,1);class vm extends Ie{constructor(){super(),this.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new re([0,2,0,0,2,0],2))}}const _m=new vm;class Pr{constructor(t){this._mesh=new B(_m,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,gm)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class xm extends Un{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Me?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=$n.clone(t.uniforms),this.material=new Me({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Pr(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Xo extends Un{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,r,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}}class Mm extends Un{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class ym{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new Ct);this._width=i.width,this._height=i.height,e=new li(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:wi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xm(Bl),this.copyPass.material.blending=bi,this.clock=new Ph}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,s=this.passes.length;n<s;n++){const r=this.passes[n];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Xo!==void 0&&(r instanceof Xo?i=!0:r instanceof Mm&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Sm extends Un{constructor(t,e,i=null,n=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Mt}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=n}}const Em={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Mt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Cn extends Un{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new Ct(t.x,t.y):new Ct(256,256),this.clearColor=new Mt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new li(s,r,{type:wi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new li(s,r,{type:wi});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const p=new li(s,r,{type:wi});p.texture.name="UnrealBloomPass.v"+d,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),s=Math.round(s/2),r=Math.round(r/2)}const o=Em;this.highPassUniforms=$n.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Me({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Ct(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Bl;this.copyUniforms=$n.clone(h.uniforms),this.blendMaterial=new Me({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:di,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Mt,this.oldClearAlpha=1,this.basic=new ht,this.fsQuad=new Pr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new Ct(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Cn.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Cn.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeparableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Me({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Ct(.5,.5)},direction:{value:new Ct(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Me({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Cn.BlurDirectionX=new Ct(1,0);Cn.BlurDirectionY=new Ct(0,1);const bm={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class wm extends Un{constructor(){super();const t=bm;this.uniforms=$n.clone(t.uniforms),this.material=new Mh({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Pr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},$t.getTransfer(this._outputColorSpace)===se&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===il?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===nl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===sl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===mr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===rl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ol?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===al&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function Xe({tint:a=61695,intensity:t=1.35,speed:e=1.4,scale:i=2.6,rimPower:n=2.1}={}){return new Me({uniforms:{uTime:{value:0},uTint:{value:new Mt(a)},uIntensity:{value:t},uSpeed:{value:e},uScale:{value:i},uRimPower:{value:n},uAlert:{value:0}},vertexShader:`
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
    `})}function pi({tileScale:a=.55,accentA:t=61695,accentB:e=16711833,pulseSpeed:i=1}={}){return new Me({uniforms:{uTime:{value:0},uTileScale:{value:a},uAccentA:{value:new Mt(t)},uAccentB:{value:new Mt(e)},uPulseSpeed:{value:i},uDanger:{value:0}},vertexShader:`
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
    `})}function Tm({irisA:a=61695,irisB:t=16711833,goldRing:e=16766720}={}){return new Me({transparent:!0,side:fe,uniforms:{uTime:{value:0},uIrisA:{value:new Mt(a)},uIrisB:{value:new Mt(t)},uGold:{value:new Mt(e)},uRage:{value:0},uPupilScale:{value:1},uLook:{value:new Ct(0,0)}},vertexShader:`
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
    `})}function Am(a,t=61695){return new Me({transparent:!0,side:fe,uniforms:{uMap:{value:a},uTime:{value:0},uAccent:{value:new Mt(t)},uHover:{value:0},uCleared:{value:0}},vertexShader:`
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
    `})}function kl(a=61695,t=.22){return new Me({transparent:!0,depthWrite:!1,blending:di,side:fe,uniforms:{uColor:{value:new Mt(a)},uTime:{value:0},uOpacity:{value:t}},vertexShader:`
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
    `})}class Rm{constructor(t,e,i,n){this.canvas=t,this.state=e,this.audio=i,this.host=n,this.renderer=new mm({canvas:t,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.toneMapping=mr,this.renderer.toneMappingExposure=.96,this.renderer.outputColorSpace=De,this.scene=new ph,this.scene.background=new Mt(y.obsidian),this.scene.fog=new Ye(y.indigoVoid,.024),this.camera=new We(62,window.innerWidth/window.innerHeight,.1,180),this.camera.position.set(0,4.2,14.5),this.baseFov=62,this.fovOffset=0,this.shakeAmp=0,this.hitStop=0,this.elapsed=0,this.composer=new ym(this.renderer),this.renderPass=new Sm(this.scene,this.camera),this.bloomPass=new Cn(new Ct(window.innerWidth,window.innerHeight),.34,.4,.84),this.outputPass=new wm,this.composer.addPass(this.renderPass),this.composer.addPass(this.bloomPass),this.composer.addPass(this.outputPass),this.texLoader=new Th,this.textureCache=new Map,this.videoCache=new Map,this.modeRoot=new Jt,this.vfxRoot=new Jt,this.scene.add(this.modeRoot),this.scene.add(this.vfxRoot),this.particles=[],this.sharedShardGeo=new Te(.14,0),this.sharedSparkGeo=new Ar(.09,0),this.raycaster=new Lh,this.pointer=new Ct(0,0),this.pointerDownPos=new Ct(0,0),this.isPointerDown=!1,this.keys=new Set,this.flashEl=document.getElementById("screen-flash"),this.floatLayer=document.getElementById("float-text-layer"),this.activeMode=null,this.paused=!1,this.onBeforeTick=null,this.onRumble=null,this._rafId=null,this._lastTime=performance.now(),this._bindEvents()}_bindEvents(){window.addEventListener("resize",()=>this.resize()),window.addEventListener("pointermove",t=>{const e=this.canvas.getBoundingClientRect();this.pointer.x=(t.clientX-e.left)/e.width*2-1,this.pointer.y=-((t.clientY-e.top)/e.height)*2+1,this.activeMode&&this.activeMode.onPointerMove&&!this.paused&&this.activeMode.onPointerMove(t,this.pointer)}),this.canvas.addEventListener("pointerdown",t=>{this.audio.unlock(),this.isPointerDown=!0,this.pointerDownPos.set(t.clientX,t.clientY);const e=this.canvas.getBoundingClientRect();this.pointer.x=(t.clientX-e.left)/e.width*2-1,this.pointer.y=-((t.clientY-e.top)/e.height)*2+1,this.activeMode&&this.activeMode.onPointerDown&&!this.paused&&this.activeMode.onPointerDown(t,this.pointer)}),window.addEventListener("pointerup",t=>{this.isPointerDown&&(this.isPointerDown=!1,this.activeMode&&this.activeMode.onPointerUp&&!this.paused&&this.activeMode.onPointerUp(t,this.pointer))}),window.addEventListener("keydown",t=>{if(this.audio.unlock(),this.host.isFmvActive()&&(t.code==="Space"||t.code==="Enter"||t.code==="Escape")){t.preventDefault(),t.stopImmediatePropagation(),this.host.skipFmv();return}this.keys.add(t.code),this.activeMode&&this.activeMode.onKeyDown&&!this.paused&&this.activeMode.onKeyDown(t)}),window.addEventListener("keyup",t=>{this.keys.delete(t.code),this.activeMode&&this.activeMode.onKeyUp&&!this.paused&&this.activeMode.onKeyUp(t)})}resize(){const t=Math.max(320,window.innerWidth),e=Math.max(240,window.innerHeight);this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1),this.composer.setSize(t,e),this.bloomPass.setSize(t,e)}loadTexture(t){if(this.textureCache.has(t))return this.textureCache.get(t);const e=this.texLoader.load(t);return e.colorSpace=De,e.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),this.textureCache.set(t,e),e}loadVideoTexture(t,e=null){if(this.videoCache.has(t)){const s=this.videoCache.get(t);return s.video.play().catch(()=>{}),s.texture}const i=document.createElement("video");i.crossOrigin="anonymous",i.loop=!0,i.muted=!0,i.playsInline=!0,i.preload="auto",i.src=Qi(t);const n=new _h(i);return n.colorSpace=De,n.minFilter=ke,n.magFilter=ke,i.play().catch(()=>{}),this.videoCache.set(t,{video:i,texture:n,fallback:e}),n}addShake(t=.25){this.shakeAmp=Math.min(1.1,Math.max(this.shakeAmp,t)),this.onRumble&&t>=.18&&this.onRumble(Math.min(1,t*1.15),Math.min(1,t*.8),t>.5?210:105)}addHitStop(t=.045){this.hitStop=Math.max(this.hitStop,t)}kickFov(t=8){this.fovOffset=Math.max(-12,Math.min(24,this.fovOffset+t))}flashScreen(t="rgba(0, 240, 255, 0.35)",e=220){this.flashEl&&(this.flashEl.style.background=`radial-gradient(circle at center, transparent 15%, ${t} 100%)`,this.flashEl.style.opacity="1",clearTimeout(this._flashTimer),this._flashTimer=setTimeout(()=>{this.flashEl.style.opacity="0"},e))}spawnFloatingText(t,e=null,i="#FFD700",n="md"){if(!this.floatLayer)return;const s=document.createElement("div");s.className=`float-pop float-${n}`,s.textContent=t,s.style.color=i;let r=window.innerWidth*.5,o=window.innerHeight*.42;if(e){const l=e.clone().project(this.camera);r=(l.x*.5+.5)*window.innerWidth,o=(-l.y*.5+.5)*window.innerHeight}s.style.left=`${Math.max(80,Math.min(window.innerWidth-80,r))}px`,s.style.top=`${Math.max(70,Math.min(window.innerHeight-90,o))}px`,this.floatLayer.appendChild(s),setTimeout(()=>s.remove(),920)}spawnBurst(t,{color:e=y.gold,secondaryColor:i=y.cyan,count:n=24,speed:s=7.5,scale:r=1,gravity:o=9,life:l=.78,shards:c=!0}={}){const h=c?this.sharedShardGeo:this.sharedSparkGeo;for(let d=0;d<n;d++){const u=d%3===0?i:d%5===0?y.opticWhite:e,p=new ht({color:u,transparent:!0,opacity:1,blending:di,depthWrite:!1}),g=new B(h,p);g.position.copy(t);const v=r*(.55+Math.random()*1.15);g.scale.set(v,v*(c?1.5:1),v*.55);const m=Math.random()*Math.PI*2,f=Math.acos(2*Math.random()-1),S=s*(.35+Math.random()*.85),b=new P(Math.sin(f)*Math.cos(m)*S,Math.abs(Math.cos(f))*S+1.8,Math.sin(f)*Math.sin(m)*S),_=new P((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14);this.vfxRoot.add(g),this.particles.push({mesh:g,mat:p,vel:b,rot:_,gravity:o,age:0,life:l*(.7+Math.random()*.5)})}}clearParticles(){for(const t of this.particles)this.vfxRoot.remove(t.mesh),t.mat.dispose();this.particles.length=0}buildEyeOfVorath(t=1.85,{irisA:e=y.cyan,irisB:i=y.magenta}={}){const n=new Jt,s=Tm({irisA:e,irisB:i,goldRing:y.gold}),r=new B(new jn(t,48),s);n.add(r);const o=Xe({tint:e,intensity:1.5}),l=new B(new Zt(t*1.04,t*.085,16,48),new zt({color:y.gold,emissive:y.moltenGold,emissiveIntensity:.45,metalness:.95,roughness:.16}));n.add(l);const c=new B(new Zt(t*1.32,t*.04,12,64),o);c.scale.set(1.24,.86,1),n.add(c);const h=new B(new Zt(t*1.52,t*.025,10,48),new ht({color:e,transparent:!0,opacity:.72}));h.rotation.x=.55,n.add(h);const d=new Je(t*.09,t*.58,4),u=new zt({color:y.gold,emissive:y.moltenGold,emissiveIntensity:.65,metalness:.95,roughness:.12});for(let p=0;p<8;p++){const g=p/8*Math.PI*2,v=new B(d,u),m=t*(p%2===0?1.48:1.28);v.position.set(Math.cos(g)*m,Math.sin(g)*m,0),v.rotation.z=g-Math.PI/2,p%2===1&&v.scale.setScalar(.65),n.add(v)}return n.userData={eyeMat:s,oilMat:o,ringOuter:c,ringTilt:h},n}buildOilSlickSkeleton({scale:t=1,eyeColor:e=y.crimson,withScythe:i=!1,capeColor:n=y.ultraviolet}={}){const s=new Jt,r=Xe({tint:e,intensity:1.65,speed:2}),o=new zt({color:y.gold,emissive:y.moltenGold,emissiveIntensity:.55,metalness:.95,roughness:.14}),l=new ht({color:e}),c=new B(new ts(.38,1),r);c.scale.set(.92,1.08,.98),c.position.y=1.68,s.add(c);const h=new B(new At(.32,.16,.34),r);h.position.set(0,1.38,.08),s.add(h);const d=new In(.085,10,10),u=new B(d,l);u.position.set(-.14,1.72,.31);const p=new B(d,l);p.position.set(.14,1.72,.31),s.add(u,p);const g=new B(new Zt(.28,.035,8,16),o);g.rotation.x=Math.PI/2,g.position.y=2.02,s.add(g);for(let S=0;S<5;S++){const b=S/5*Math.PI*2,_=new B(new Je(.04,.22,4),o);_.position.set(Math.cos(b)*.27,2.15,Math.sin(b)*.27),s.add(_)}const v=new B(new le(.09,.07,1.15,8),r);v.position.y=.78,s.add(v);for(let S=0;S<4;S++){const b=new B(new Zt(.33-S*.04,.036,8,18,Math.PI*1.4),r);b.position.y=1.16-S*.16,b.rotation.x=Math.PI/2,b.rotation.z=-Math.PI*.2,s.add(b)}const m=new B(new Te(.16,0),l);m.position.set(0,.96,.06),s.add(m);for(const S of[-1,1]){const b=new B(new Te(.24,0),o);b.position.set(S*.54,1.24,0),b.scale.set(1.2,.75,.9),s.add(b);const _=new B(new le(.055,.04,.85,6),r);_.position.set(S*.68,.85,.22),_.rotation.z=S*-.25,_.rotation.x=-.55,s.add(_);const C=new B(new Je(.09,.3,4),o);C.position.set(S*.78,.55,.52),C.rotation.x=Math.PI*.45,s.add(C)}const f=new B(new Je(.75,1.45,7,1,!0),new ht({color:n,transparent:!0,opacity:.42,side:fe,blending:di,depthWrite:!1}));if(f.position.y=.52,s.add(f),i){const S=new B(new le(.035,.035,2.8,8),o);S.position.set(.88,1.2,.45),S.rotation.z=-.18;const b=new B(new Zt(.68,.055,6,18,Math.PI*.72),new ht({color:e}));b.position.set(.45,2.38,.45),b.rotation.z=.35,s.add(S,b)}return s.scale.setScalar(t),s.userData={oilMat:r,heart:m,cloak:f},s}buildMuralBackdrop(t,e=26,i=14.5,n=y.gold){const s=new Jt,r=this.loadTexture(t),o=new B(new ye(e,i),new ht({map:r,color:16777215}));s.add(o);const l=new zt({color:y.gold,emissive:n,emissiveIntensity:.35,metalness:.95,roughness:.18}),c=.36,h=new B(new At(e+c*2,c,.5),l);h.position.y=i/2+c/2;const d=h.clone();d.position.y=-i/2-c/2;const u=new B(new At(c,i,.5),l);u.position.x=-e/2-c/2;const p=u.clone();return p.position.x=e/2+c/2,s.add(h,d,u,p),s}setMode(t){this.activeMode&&this.activeMode.dispose&&this.activeMode.dispose(),this.clearModeRoot(),this.clearParticles(),this.shakeAmp=0,this.fovOffset=0,this.hitStop=0,this.baseFov=62,this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix(),this.keys.clear(),this.activeMode=t,this.activeMode&&this.activeMode.init&&this.activeMode.init(this.modeRoot)}clearModeRoot(){for(;this.modeRoot.children.length;){const t=this.modeRoot.children[0];this.modeRoot.remove(t),t.traverse(e=>{if(e.geometry&&e.geometry!==this.sharedShardGeo&&e.geometry!==this.sharedSparkGeo&&e.geometry.dispose(),e.material){const i=Array.isArray(e.material)?e.material:[e.material];for(const n of i)n&&typeof n.dispose=="function"&&n.dispose()}})}}start(){if(this._rafId!==null)return;this._lastTime=performance.now();const t=e=>{this._rafId=requestAnimationFrame(t);const i=Math.min(.05,Math.max(.001,(e-this._lastTime)/1e3));this._lastTime=e,this.audio.tick(i),this.host.tick(i),this.onBeforeTick&&this.onBeforeTick(i),this.paused||(this.hitStop>0?this.hitStop=Math.max(0,this.hitStop-i):(this.elapsed+=i,this.activeMode&&this.activeMode.update&&this.activeMode.update(i,this.elapsed),this._updateParticles(i))),this.fovOffset*=Math.pow(.015,i);const n=this.baseFov+this.fovOffset;Math.abs(this.camera.fov-n)>.02&&(this.camera.fov=n,this.camera.updateProjectionMatrix());const s=this.camera.position.clone(),r=this.camera.rotation.z;this.shakeAmp>.002?(this.camera.position.x+=(Math.random()-.5)*this.shakeAmp,this.camera.position.y+=(Math.random()-.5)*this.shakeAmp,this.camera.rotation.z+=(Math.random()-.5)*this.shakeAmp*.08,this.shakeAmp*=Math.pow(.0012,i)):this.shakeAmp=0,this.state.data.settings.bloom?this.composer.render():this.renderer.render(this.scene,this.camera),this.camera.position.copy(s),this.camera.rotation.z=r};this._rafId=requestAnimationFrame(t)}_updateParticles(t){for(let e=this.particles.length-1;e>=0;e--){const i=this.particles[e];if(i.age+=t,i.age>=i.life){this.vfxRoot.remove(i.mesh),i.mat.dispose(),this.particles.splice(e,1);continue}i.vel.y-=i.gravity*t,i.mesh.position.addScaledVector(i.vel,t),i.mesh.rotation.x+=i.rot.x*t,i.mesh.rotation.y+=i.rot.y*t,i.mesh.rotation.z+=i.rot.z*t;const n=1-i.age/i.life;i.mat.opacity=n,i.mesh.scale.multiplyScalar(.992)}}}function As(a,t=.22){if(!Number.isFinite(a))return 0;const e=Math.abs(a);if(e<=t)return 0;const i=(e-t)/(1-t);return Math.sign(a)*Math.min(1,i)}function Cm(a,t,e=36){const i=Math.abs(a),n=Math.abs(t);return Math.max(i,n)<e?null:i>=n?a>0?"right":"left":t<0?"up":"down"}class Pm{constructor(t,e){this.engine=t,this.app=e,this.deckEl=document.getElementById("touch-deck"),this.padBadge=document.getElementById("hud-pad-badge"),this.currentModeKey="",this.heldVirtualKeys=new Set,this.prevButtons=[],this.prevStickX=0,this.connectedPadIndex=-1,this.swipeStart=null,this._bindSwipe(),this._bindGamepadEvents(),this.refreshVisibility()}isTouchDevice(){var t;return typeof window>"u"?!1:((t=window.matchMedia)==null?void 0:t.call(window,"(pointer: coarse)").matches)||navigator.maxTouchPoints>0&&window.innerWidth<=1024}shouldShowDeck(){const t=this.engine.state.data.settings.touchDeck,e=this.engine.state.data.mode;return e==="title"||e==="victory"?!1:t==="on"?!0:t==="off"?!1:this.isTouchDevice()}_bindSwipe(){const t=this.engine.canvas;t&&(t.addEventListener("touchstart",e=>{if(e.touches.length!==1)return;const i=e.touches[0];this.swipeStart={x:i.clientX,y:i.clientY,time:performance.now()}},{passive:!0}),t.addEventListener("touchend",e=>{if(!this.swipeStart||!e.changedTouches.length)return;const i=e.changedTouches[0],s=performance.now()-this.swipeStart.time<480?Cm(i.clientX-this.swipeStart.x,i.clientY-this.swipeStart.y,34):null;if(this.swipeStart=null,!s||this.engine.paused)return;const r=this.engine.state.data.mode;r==="chase"?s==="left"?this._tapKey("KeyA"):s==="right"?this._tapKey("KeyD"):s==="up"?this._tapKey("Space"):s==="down"&&this._tapKey("KeyE"):r==="boss"&&(s==="left"?this._tapKey("KeyA"):s==="right"?this._tapKey("KeyD"):s==="up"?this._tapKey("Space"):s==="down"&&this._tapKey("KeyS"))},{passive:!0}))}_bindGamepadEvents(){window.addEventListener("gamepadconnected",t=>{this.connectedPadIndex=t.gamepad.index,this._updatePadBadge(!0,t.gamepad.id),this.rumble(.25,.45,110)}),window.addEventListener("gamepaddisconnected",t=>{this.connectedPadIndex===t.gamepad.index&&(this.connectedPadIndex=-1,this._updatePadBadge(!1,""))})}_updatePadBadge(t,e=""){this.padBadge&&(this.padBadge.classList.toggle("hidden",!t),this.padBadge.title=t?`Gamepad connected: ${e}`:"")}rumble(t=.5,e=.4,i=120){if(this.connectedPadIndex<0||!navigator.getGamepads)return;const n=navigator.getGamepads()[this.connectedPadIndex],s=n==null?void 0:n.vibrationActuator;s&&typeof s.playEffect=="function"&&s.playEffect("dual-rumble",{startDelay:0,duration:i,strongMagnitude:Math.min(1,Math.max(0,t)),weakMagnitude:Math.min(1,Math.max(0,e))}).catch(()=>{})}_tapKey(t){if(this.engine.audio.unlock(),this.engine.host.isFmvActive()&&(t==="Space"||t==="Enter")){this.engine.host.skipFmv();return}const e={code:t,preventDefault(){}};this.engine.activeMode&&this.engine.activeMode.onKeyDown&&!this.engine.paused&&this.engine.activeMode.onKeyDown(e)}_setHoldKey(t,e){e?(this.heldVirtualKeys.add(t),this.engine.keys.add(t)):(this.heldVirtualKeys.delete(t),this.engine.keys.delete(t))}releaseAllVirtual(){for(const t of this.heldVirtualKeys)this.engine.keys.delete(t);this.heldVirtualKeys.clear()}refreshVisibility(){if(!this.deckEl)return;const t=this.shouldShowDeck();if(this.deckEl.classList.toggle("hidden",!t),!t){this.releaseAllVirtual();return}const e=this.engine.state.data.mode;e!==this.currentModeKey&&(this.currentModeKey=e,this.releaseAllVirtual(),this._renderDeck(e))}_renderDeck(t){this.deckEl&&(t==="chase"?this.deckEl.innerHTML=`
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
      `,this.deckEl.querySelectorAll("[data-tap]").forEach(e=>{const i=e.dataset.tap;e.addEventListener("pointerdown",s=>{s.preventDefault(),s.stopPropagation(),e.classList.add("pressed"),this._tapKey(i)});const n=()=>e.classList.remove("pressed");e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("pointerleave",n)}),this.deckEl.querySelectorAll("[data-hold]").forEach(e=>{const i=e.dataset.hold;e.addEventListener("pointerdown",s=>{s.preventDefault(),s.stopPropagation(),this.engine.audio.unlock(),e.classList.add("pressed"),this._setHoldKey(i,!0)});const n=()=>{e.classList.remove("pressed"),this._setHoldKey(i,!1)};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("pointerleave",n)}))}tick(t){if(this.refreshVisibility(),!navigator.getGamepads)return;const e=navigator.getGamepads();let i=this.connectedPadIndex>=0?e[this.connectedPadIndex]:null;if(!i){for(const h of e)if(h&&h.connected){i=h,this.connectedPadIndex=h.index,this._updatePadBadge(!0,h.id);break}}if(!i)return;const n=h=>{var d;return!!((d=i.buttons[h])!=null&&d.pressed&&!this.prevButtons[h])},s=h=>{var d;return!!((d=i.buttons[h])!=null&&d.pressed)},r=As(i.axes[0]||0,.24),o=As(i.axes[1]||0,.24),l=As(i.axes[2]||0,.24),c=As(i.axes[3]||0,.24);if(n(9)&&this.engine.state.data.mode!=="title"&&this.app.togglePause(),this.engine.host.isFmvActive()&&(n(0)||n(1)))this.engine.host.skipFmv();else if(!this.engine.paused){const h=this.engine.state.data.mode;h==="title"&&n(0)?(this.engine.audio.unlock(),this.app.enterFoyer(!0)):h==="foyer"?(this._setHoldKey("KeyW",o<-.25||s(12)),this._setHoldKey("KeyS",o>.25||s(13)),this._setHoldKey("KeyA",r<-.25||s(14)),this._setHoldKey("KeyD",r>.25||s(15)),(Math.abs(l)>.05||Math.abs(c)>.05)&&(this.engine.pointer.x=Math.max(-1,Math.min(1,l)),this.engine.pointer.y=Math.max(-1,Math.min(1,-c)))):h==="chase"?((r<-.55&&this.prevStickX>=-.55||n(14))&&this._tapKey("KeyA"),(r>.55&&this.prevStickX<=.55||n(15))&&this._tapKey("KeyD"),(n(0)||n(12))&&this._tapKey("Space"),(n(2)||n(5)||n(7))&&this._tapKey("KeyE")):h==="escape"?(this._setHoldKey("KeyW",o<-.22||s(12)),this._setHoldKey("KeyS",o>.22||s(13)),this._setHoldKey("KeyA",r<-.22||s(14)),this._setHoldKey("KeyD",r>.22||s(15)),this._setHoldKey("ShiftLeft",s(4)||s(6)),this.engine.activeMode&&typeof this.engine.activeMode.yaw=="number"&&Math.abs(l)>.05&&(this.engine.activeMode.yaw-=l*2.8*t),(n(0)||n(2)||n(5))&&this._tapKey("Space")):h==="boss"?((n(4)||n(2)||n(14))&&this._tapKey("KeyA"),(n(0)||n(12)||n(13))&&this._tapKey("KeyS"),(n(5)||n(1)||n(15))&&this._tapKey("KeyD"),(n(3)||n(6)||n(7))&&this._tapKey("Space")):h==="puzzle"&&(n(3)&&this._tapKey("KeyH"),(n(2)||n(5))&&this._tapKey("KeyE"),n(1)&&this._tapKey("KeyR"),n(0)&&this._tapKey("Space"))}this.prevStickX=r,this.prevButtons=i.buttons.map(h=>!!h.pressed)}}class Yo{constructor(t,{isTitleBackdrop:e=!1,onSelectWing:i,onEnterFinalVault:n}={}){this.engine=t,this.isTitleBackdrop=e,this.onSelectWing=i,this.onEnterFinalVault=n,this.portals=[],this.vaultDoor=null,this.shadersToTick=[],this.godRays=[],this.sentinels=[],this.flames=[],this.dustPoints=null,this.eyeGroup=null,this.hoveredWing=null,this.glideTarget=null,this.glideProgress=0,this.camPos=new P(0,4.1,13.8),this.camYaw=0,this.camPitch=.05,this.tooltipEl=document.getElementById("foyer-tooltip")}init(t){this.root=t,this.engine.scene.background=new Mt(y.obsidian),this.engine.scene.fog=new Ye(y.indigoVoid,.022),this.engine.baseFov=this.isTitleBackdrop?58:62;const e=new fi(y.ultraviolet,.55);t.add(e);const i=new te(y.gold,58,42,1.5);i.position.set(0,12.5,4),t.add(i);const n=new te(y.cyan,44,38,1.4);n.position.set(-12,7.5,-4),t.add(n);const s=new te(y.magenta,44,38,1.4);s.position.set(12,7.5,-4),t.add(s);const r=new te(y.ultraviolet,62,48,1.3);r.position.set(0,11.5,-14),t.add(r);const o=pi({tileScale:.42,accentA:y.cyan,accentB:y.magenta,pulseSpeed:1});this.shadersToTick.push(o);const l=new B(new jn(28,64),o);l.rotation.x=-Math.PI/2,t.add(l);const c=new zt({color:y.gold,emissive:y.moltenGold,emissiveIntensity:.45,metalness:.96,roughness:.14}),h=new zt({color:y.indigoVoid,emissive:y.plumVoid,emissiveIntensity:.25,metalness:.85,roughness:.18}),d=new B(new le(3.4,4.1,.36,32),h);d.position.set(0,.18,-1.5);const u=new B(new Zt(3.55,.08,12,64),c);u.rotation.x=Math.PI/2,u.position.set(0,.38,-1.5),t.add(d,u);const p=Xe({tint:y.ultraviolet,intensity:1.15,scale:1.2});this.shadersToTick.push(p);for(let F=0;F<12;F++){const N=F/12*Math.PI*2+Math.PI/12,V=16.5,W=Math.cos(N)*V,Y=Math.sin(N)*V-1.5,j=new B(new le(.45,.62,18,10),p);j.position.set(W,9,Y),t.add(j);const X=new B(new le(.85,.48,.7,8),c);X.position.set(W,17.5,Y),t.add(X);const nt=new B(new Zt(.62,.06,8,16),c);nt.rotation.x=Math.PI/2,nt.position.set(W,5.2,Y),t.add(nt);const at=new B(new At(.24,.34,V*1.05),c);at.position.set(W*.5,19.2,(Y-1.5)*.5),at.lookAt(0,21.8,-1.5),t.add(at)}const g=this.engine.loadTexture("./assets/plates/foyer_rose_window.jpg"),v=new B(new jn(7.2,64),new ht({map:g,color:16777215}));v.position.set(0,11.4,-15.8),t.add(v);const m=new B(new Zt(7.35,.34,16,64),c);m.position.copy(v.position),t.add(m);const f=[y.cyan,y.magenta,y.gold,y.ultraviolet];for(let F=0;F<4;F++){const N=kl(f[F],.16);this.godRays.push(N);const V=new B(new ye(5.2,22),N);V.position.set((F-1.5)*3.1,7.6,-7.2),V.rotation.x=-.58,V.rotation.z=(F-1.5)*-.16,t.add(V)}for(const F of[-1,1])for(let V=0;V<18;V++){const W=V/17,Y=Math.PI*(.14+W*.36),j=13.8-W*2.2,X=F*Math.cos(Y)*j,nt=-Math.sin(Y)*j+1.8,at=W*6.8+.2,pt=new B(new At(2.5,.34,1.05),h);pt.position.set(X,at,nt),pt.rotation.y=F*(Y-Math.PI/2),t.add(pt);const Ut=new B(new At(1.15,.36,1.08),new ht({color:V%2===0?y.crimson:y.gold}));if(Ut.position.copy(pt.position),Ut.rotation.copy(pt.rotation),t.add(Ut),V%2===0){const Yt=new B(new le(.05,.06,1.15,6),c);Yt.position.set(X-F*.95,at+.65,nt),t.add(Yt)}}const S=new B(new At(9.6,.55,3.6),h);S.position.set(0,7,-11.4);const b=new B(new At(9.8,.16,3.8),c);b.position.set(0,7.32,-11.4),t.add(S,b);const _=this.engine.state.allSealsBroken(),C=this.engine.buildEyeOfVorath(1.65,{irisA:_?y.emerald:y.crimson,irisB:_?y.gold:y.ultraviolet});C.position.set(0,9.75,-12.6),C.userData.isVaultDoor=!0,t.add(C),this.vaultDoor=C,this.shadersToTick.push(C.userData.eyeMat,C.userData.oilMat),Se.forEach((F,N)=>{const V=this.engine.state.data.sealsBroken.includes(F.id),W=new B(new Te(.32,0),new ht({color:V?y.gold:F.accent}));W.position.set((N-(Se.length-1)/2)*1.48,7.95,-9.9),W.userData.phase=N*1.4,this.flames.push(W),t.add(W)}),this.eyeGroup=this.engine.buildEyeOfVorath(1.42,{irisA:y.cyan,irisB:y.magenta}),this.eyeGroup.position.set(0,3.35,-1.8),t.add(this.eyeGroup),this.shadersToTick.push(this.eyeGroup.userData.eyeMat,this.eyeGroup.userData.oilMat),this.portals=[];for(const F of Se){const N=new Jt;N.position.set(F.portalPos[0],F.portalPos[1],F.portalPos[2]),N.rotation.y=F.portalRotY;const V=3.25,W=4.95;for(const ft of[-1,1]){const rt=new B(new le(.18,.24,W,8),c);rt.position.set(ft*(V/2+.14),0,0),N.add(rt);const Et=new B(new Te(.22,0),new ht({color:F.accent}));Et.position.set(ft*(V/2+.16),W*.25,.35),Et.userData.phase=F.portalPos[0]+ft,this.flames.push(Et),N.add(Et)}const Y=new B(new Zt(V/2+.12,.14,10,28,Math.PI),c);Y.position.set(0,W*.32,0),Y.scale.set(1,1.15,1),N.add(Y);const j=new B(new Te(.35,0),new ht({color:F.secondary}));j.position.set(0,W*.68,.15),N.add(j);const X=new B(new At(V+1,.35,1.3),h);X.position.set(0,-W/2-.1,.2),N.add(X);const nt=this.engine.loadVideoTexture(F.fmv,F.mural),at=this.engine.state.data.sealsBroken.includes(F.id),pt=Am(nt,F.accent);pt.uniforms.uCleared.value=at?1:0,this.shadersToTick.push(pt);const Ut=this.engine.loadTexture(F.mural),Yt=new B(new ye(V-.08,W-.12),new ht({map:Ut,color:16777215}));Yt.position.z=-.06,N.add(Yt);const K=new B(new ye(V,W),pt);K.userData={wing:F,holoMat:pt,group:N},N.add(K);const it=new te(F.accent,14,9,1.8);if(it.position.set(0,.4,1.5),N.add(it),at){const ft=new B(new Zt(1.15,.055,8,32),new ht({color:y.gold}));ft.position.set(0,.2,.18),N.add(ft)}t.add(N),this.portals.push({wing:F,mesh:K,holoMat:pt,group:N,hoverVal:0})}for(const F of[-6.8,6.8]){const N=new Jt;N.position.set(F,11.2,1.5);const V=new B(new Zt(1.9,.09,10,28),c);V.rotation.x=Math.PI/2,N.add(V);for(let W=0;W<6;W++){const Y=W/6*Math.PI*2,j=new B(new Je(.14,.46,5),new ht({color:W%2===0?y.cyan:y.magenta}));j.position.set(Math.cos(Y)*1.9,.35,Math.sin(Y)*1.9),j.userData.phase=W+F,this.flames.push(j),N.add(j)}t.add(N)}for(const F of[-1,1]){const N=this.engine.buildOilSlickSkeleton({scale:1.05,eyeColor:F<0?y.cyan:y.magenta,withScythe:!0,capeColor:F<0?y.cobalt:y.ultraviolet});N.position.set(F*6.8,.7,2.8),N.rotation.y=F*-.55,t.add(N),this.sentinels.push({mesh:N,side:F,baseY:.7}),this.shadersToTick.push(N.userData.oilMat)}const R=320,A=new Float32Array(R*3),L=new Float32Array(R*3),w=[y.gold,y.cyan,y.magenta,y.ultraviolet,y.emerald],M=new Mt;for(let F=0;F<R;F++)A[F*3]=(Math.random()-.5)*32,A[F*3+1]=.6+Math.random()*17,A[F*3+2]=(Math.random()-.5)*28-2,M.setHex(w[F%w.length]),L[F*3]=M.r,L[F*3+1]=M.g,L[F*3+2]=M.b;const D=new Ie;D.setAttribute("position",new Qe(A,3)),D.setAttribute("color",new Qe(L,3)),this.dustPoints=new vh(D,new Cl({size:.16,vertexColors:!0,transparent:!0,opacity:.85,blending:di,depthWrite:!1})),t.add(this.dustPoints),this.tooltipEl&&this.tooltipEl.classList.remove("visible")}triggerGlideToWing(t){this.glideTarget||(this.glideTarget={type:"wing",wing:t,from:this.engine.camera.position.clone(),to:new P(t.portalPos[0]*.78,t.portalPos[1]+.15,t.portalPos[2]+1.4),lookAt:new P(t.portalPos[0],t.portalPos[1],t.portalPos[2]-2)},this.glideProgress=0,this.engine.audio.playSfx("burst",{volume:.65}),this.engine.kickFov(16),this.engine.flashScreen("rgba(0, 240, 255, 0.42)",260),this.tooltipEl&&this.tooltipEl.classList.remove("visible"))}onPointerMove(t,e){if(this.isTitleBackdrop||this.glideTarget)return;this.engine.raycaster.setFromCamera(e,this.engine.camera);const i=this.portals.map(s=>s.mesh),n=this.engine.raycaster.intersectObjects(i,!1);if(n.length){const s=n[0].object.userData.wing;if(this.hoveredWing=s,this.engine.canvas.style.cursor="pointer",this.tooltipEl){const r=this.engine.state.data.sealsBroken.includes(s.id),o=this.engine.state.data.wingRanks[s.id];this.tooltipEl.style.borderColor=s.accentHex,this.tooltipEl.innerHTML=`
          <div class="tt-roman" style="color:${s.accentHex}">WING ${s.roman} · ${r?`SEAL BROKEN (${o||"A"})`:"SEAL ACTIVE"}</div>
          <div class="tt-title">${s.name}: ${s.puzzleTitle}</div>
          <div class="tt-sub">${s.subtitle}</div>
          <div class="tt-cta">CLICK TO LAUNCH CORRIDOR CHASE &amp; BOSS</div>
        `,this.tooltipEl.style.left=`${Math.min(window.innerWidth-310,Math.max(20,t.clientX+20))}px`,this.tooltipEl.style.top=`${Math.min(window.innerHeight-150,Math.max(70,t.clientY-24))}px`,this.tooltipEl.classList.add("visible")}}else this.hoveredWing=null,this.engine.canvas.style.cursor="default",this.tooltipEl&&this.tooltipEl.classList.remove("visible")}onPointerDown(t,e){if(this.isTitleBackdrop||this.glideTarget)return;this.engine.raycaster.setFromCamera(e,this.engine.camera);const i=this.engine.raycaster.intersectObjects(this.portals.map(n=>n.mesh),!1);if(i.length){this.triggerGlideToWing(i[0].object.userData.wing);return}this.vaultDoor&&this.engine.state.allSealsBroken()&&this.engine.raycaster.intersectObject(this.vaultDoor,!0).length&&this.onEnterFinalVault&&(this.engine.audio.playSfx("portal",{volume:.85}),this.onEnterFinalVault())}onKeyDown(t){if(this.isTitleBackdrop||this.glideTarget)return;const e=["Digit1","Digit2","Digit3","Digit4","Digit5","Digit6"].indexOf(t.code);e!==-1&&Se[e]&&this.triggerGlideToWing(Se[e])}update(t,e){for(const i of this.shadersToTick)i.uniforms.uTime&&(i.uniforms.uTime.value=e);for(const i of this.godRays)i.uniforms.uTime.value=e;for(const i of this.portals){const n=this.hoveredWing&&this.hoveredWing.id===i.wing.id;i.hoverVal+=((n?1:0)-i.hoverVal)*Math.min(1,t*10),i.holoMat.uniforms.uHover.value=i.hoverVal,i.group.scale.setScalar(1+i.hoverVal*.045)}if(this.eyeGroup){if(this.eyeGroup.position.y=3.35+Math.sin(e*1.45)*.22,this.eyeGroup.userData.ringOuter.rotation.z=e*.35,this.eyeGroup.userData.ringTilt.rotation.y=-e*.72,this.engine.state.data.settings.eyeTracking){const i=this.isTitleBackdrop?Math.sin(e*.7)*.5:this.engine.pointer.x,n=this.isTitleBackdrop?Math.cos(e*.5)*.35:this.engine.pointer.y;this.eyeGroup.rotation.y+=(i*.42-this.eyeGroup.rotation.y)*Math.min(1,t*6),this.eyeGroup.rotation.x+=(-n*.24-this.eyeGroup.rotation.x)*Math.min(1,t*6),this.eyeGroup.userData.eyeMat.uniforms.uLook.value.set(i,n)}this.eyeGroup.userData.eyeMat.uniforms.uPupilScale.value=.95+Math.sin(e*2.6)*.09}this.vaultDoor&&(this.vaultDoor.userData.ringOuter.rotation.z=-e*.55,this.vaultDoor.userData.ringTilt.rotation.x=.4+Math.sin(e)*.25);for(const i of this.sentinels)i.mesh.position.y=i.baseY+Math.sin(e*1.9+i.side)*.18,i.mesh.rotation.y=i.side*-.5+Math.sin(e*.65+i.side)*.14,i.mesh.userData.heart.rotation.y=e*3;for(const i of this.flames){const n=i.userData.phase||0;i.rotation.y=e*2.2+n;const s=.88+Math.sin(e*7.5+n)*.16;i.scale.set(s,s*1.25,s)}if(this.dustPoints&&(this.dustPoints.rotation.y=e*.03,this.dustPoints.position.y=Math.sin(e*.4)*.35),this.glideTarget){this.glideProgress=Math.min(1,this.glideProgress+t*1.95);const i=1-Math.pow(1-this.glideProgress,3);if(this.engine.camera.position.lerpVectors(this.glideTarget.from,this.glideTarget.to,i),this.engine.camera.lookAt(this.glideTarget.lookAt),this.glideProgress>=1){const n=this.glideTarget.wing;this.glideTarget=null,this.onSelectWing&&this.onSelectWing(n)}return}if(this.isTitleBackdrop){const i=Math.sin(e*.22)*.44,n=13.8+Math.cos(e*.31)*1.4;this.engine.camera.position.set(Math.sin(i)*n,4.35+Math.sin(e*.42)*.65,Math.cos(i)*n-.5),this.engine.camera.lookAt(0,5.25,-6.2)}else{const i=6.5*t;(this.engine.keys.has("KeyW")||this.engine.keys.has("ArrowUp"))&&(this.camPos.z-=i),(this.engine.keys.has("KeyS")||this.engine.keys.has("ArrowDown"))&&(this.camPos.z+=i),(this.engine.keys.has("KeyA")||this.engine.keys.has("ArrowLeft"))&&(this.camPos.x-=i),(this.engine.keys.has("KeyD")||this.engine.keys.has("ArrowRight"))&&(this.camPos.x+=i),this.camPos.x=Math.max(-7.5,Math.min(7.5,this.camPos.x)),this.camPos.z=Math.max(4.8,Math.min(14.5,this.camPos.z));const n=-this.engine.pointer.x*.32,s=this.engine.pointer.y*.14;this.camYaw+=(n-this.camYaw)*Math.min(1,t*4.5),this.camPitch+=(s-this.camPitch)*Math.min(1,t*4.5),this.engine.camera.position.set(this.camPos.x+this.engine.pointer.x*.7,4.1+Math.sin(e*1.1)*.08,this.camPos.z);const r=Math.sin(this.camYaw)*-14+this.camPos.x*.35,o=4.6+this.camPitch*10;this.engine.camera.lookAt(r,o,-8.5)}}dispose(){this.engine.canvas.style.cursor="default",this.tooltipEl&&this.tooltipEl.classList.remove("visible")}}const Xi=[-3.1,0,3.1];class Lm{constructor(t,e,{onComplete:i}={}){this.engine=t,this.wing=e,this.onComplete=i,this.diff=t.state.getDifficulty(),this.duration=this.diff.chaseDuration,this.speed=this.diff.chaseSpeed,this.timeLeft=this.duration,this.laneIndex=1,this.playerX=0,this.jumpY=0,this.jumpVel=0,this.hitsTaken=0,this.parries=0,this.bonusSeconds=0,this.invuln=0,this.finished=!1,this.arches=[],this.obstacles=[],this.wards=[],this.speedLines=[],this.shaders=[],this.spawnTimer=.85,this.endEye=null,this.hudEl=document.getElementById("mode-subhud")}init(t){this.root=t,this.engine.scene.background=new Mt(y.obsidian),this.engine.scene.fog=new Ye(y.plumVoid,.016),this.engine.baseFov=78,t.add(new fi(this.wing.secondary,.7));const e=new te(this.wing.accent,65,52,1.3);e.position.set(0,4.5,4),t.add(e);const i=new te(y.gold,80,95,1.2);i.position.set(0,8,-55),t.add(i),this.floorMat=pi({tileScale:.34,accentA:this.wing.accent,accentB:this.wing.secondary,pulseSpeed:2.8}),this.shaders.push(this.floorMat);const n=new B(new ye(14,140),this.floorMat);n.rotation.x=-Math.PI/2,n.position.set(0,0,-56),t.add(n);for(let l=0;l<3;l++){const c=new B(new At(.11,.05,130),new ht({color:l===1?y.gold:y.cyan}));c.position.set(Xi[l],.03,-55),t.add(c)}const s=new zt({color:y.gold,emissive:this.wing.accent,emissiveIntensity:.35,metalness:.94,roughness:.16}),r=Xe({tint:this.wing.secondary,intensity:1.25,scale:.9});this.shaders.push(r);const o=16;for(let l=0;l<o;l++){const c=new Jt,h=-l*8;c.position.z=h;for(const u of[-1,1]){const p=new B(new At(.9,10.5,.9),r);p.position.set(u*6.2,5.2,0),c.add(p);const g=new B(new At(.14,9.5,.16),new ht({color:l%2===0?this.wing.accent:y.cyan}));g.position.set(u*5.7,5,0),c.add(g);const v=new B(new ye(5.6,7.2),new ht({color:l%2===0?this.wing.secondary:y.ultraviolet,transparent:!0,opacity:.19,side:fe,blending:di}));v.position.set(u*6.7,5.2,-4),v.rotation.y=u*-Math.PI/2,c.add(v)}const d=new B(new Zt(6.2,.34,8,22,Math.PI),s);d.position.y=8.4,d.scale.set(1,.55,1),c.add(d),t.add(c),this.arches.push(c)}for(let l=0;l<48;l++){const c=new B(new At(.05,.05,4.5+Math.random()*5),new ht({color:l%3===0?y.gold:l%2===0?y.cyan:this.wing.accent,transparent:!0,opacity:.72})),h=Math.random()*Math.PI*2,d=4.4+Math.random()*3;c.position.set(Math.cos(h)*d,4.2+Math.sin(h)*3.6,-Math.random()*90),t.add(c),this.speedLines.push(c)}this.endEye=this.engine.buildEyeOfVorath(4.2,{irisA:this.wing.accent,irisB:this.wing.secondary}),this.endEye.position.set(0,4.8,-112),t.add(this.endEye),this.shaders.push(this.endEye.userData.eyeMat,this.endEye.userData.oilMat),this.runnerMarker=new B(new ci(.55,.78,24),new ht({color:y.cyan,side:fe})),this.runnerMarker.rotation.x=-Math.PI/2,this.runnerMarker.position.set(0,.08,-2.5),t.add(this.runnerMarker),this._spawnWave(-38,"ward_and_door"),this._spawnWave(-66,"pendulum"),this._spawnWave(-92,"skeleton"),this._renderSubHud(),this.engine.audio.playMusic("action"),this.engine.host.taunt("chaseStart",{cooldown:.5,mood:"intro",duration:3.6})}_spawnWave(t=-98,e=null){const i=["door","pendulum","scythe","skeleton","ward_and_door"],n=e||i[Math.floor(Math.random()*i.length)];if(n==="door"||n==="ward_and_door"){const s=Math.floor(Math.random()*3);for(let r=0;r<3;r++){if(r===s)continue;const o=new Jt,l=new B(new At(2.65,5.4,.65),new zt({color:y.plumVoid,emissive:y.crimson,emissiveIntensity:.45,metalness:.85,roughness:.2}));l.position.y=2.7;const c=new B(new At(2.78,5.55,.2),new ht({color:y.crimson,wireframe:!0}));c.position.y=2.7;const h=new B(new Te(.42,0),new ht({color:y.gold}));h.position.set(0,2.5,.42),o.add(l,c,h),o.position.set(Xi[r],0,t),this.root.add(o),this.obstacles.push({kind:"lane_block",lane:r,mesh:o,hit:!1})}(n==="ward_and_door"||Math.random()<.55)&&this._spawnWard(s,t-3)}else if(n==="scythe"){const s=new Jt,r=new B(new At(10.6,.36,.55),new ht({color:y.acidLime}));r.position.y=1.05;const o=new B(new At(10.8,.14,.72),new ht({color:y.opticWhite}));o.position.y=1.05,s.add(r,o),s.position.set(0,0,t),this.root.add(s),this.obstacles.push({kind:"low_scythe",mesh:s,hit:!1})}else if(n==="pendulum"){const s=new Jt;s.position.set(0,9.6,t);const r=new B(new le(.11,.11,7.6,8),new zt({color:y.gold,emissive:y.moltenGold,emissiveIntensity:.5,metalness:.96,roughness:.14}));r.position.y=-3.8;const o=new B(new Zt(1.45,.18,8,22,Math.PI),new ht({color:y.gold}));o.position.y=-7.2,o.rotation.z=Math.PI;const l=new B(new At(2.6,.65,.25),new ht({color:y.magenta}));l.position.y=-7.8,s.add(r,o,l),this.root.add(s),this.obstacles.push({kind:"pendulum",mesh:s,phase:Math.random()*Math.PI*2,swingSpeed:2.8,hit:!1}),Math.random()<.65&&this._spawnWard(Math.floor(Math.random()*3),t-6)}else if(n==="skeleton"){const s=Math.floor(Math.random()*3),r=this.engine.buildOilSlickSkeleton({scale:1.45,eyeColor:y.crimson,withScythe:!0,capeColor:this.wing.secondary});r.position.set(Xi[s],.25,t),this.root.add(r),this.shaders.push(r.userData.oilMat),this.obstacles.push({kind:"lane_block",lane:s,mesh:r,hit:!1});const o=(s+1+Math.floor(Math.random()*2))%3;this._spawnWard(o,t)}}_spawnWard(t,e){const i=new Jt,n=new B(new Te(.95,0),new ht({color:y.cyan})),s=new B(new Zt(1.28,.08,8,28),new ht({color:y.gold}));i.add(n,s),i.position.set(Xi[t],2.55,e),n.userData.wardRef=i,this.root.add(i),this.wards.push({lane:t,mesh:i,prism:n,halo:s,shattered:!1})}_tryParryNearest(t=null){let e=null;if(t)e=this.wards.find(s=>!s.shattered&&s.mesh===t&&s.mesh.position.z>-45);else{let s=-1/0;for(const r of this.wards){if(r.shattered)continue;const o=r.mesh.position.z;o>-28&&o<4.5&&o>s&&(s=o,e=r)}}if(!e)return!1;e.shattered=!0;const i=e.mesh.position.clone();this.root.remove(e.mesh),this.parries++,this.bonusSeconds+=4,this.engine.state.data.parriesTotal++;const n=this.engine.state.addScore(250,1,18);return this.engine.audio.playSfx("slash",{volume:.72,rate:1.15}),this.engine.audio.playComboChime(this.engine.state.data.combo),this.engine.spawnBurst(i,{color:y.cyan,secondaryColor:y.gold,count:28,speed:11,scale:1.3}),this.engine.addHitStop(.032),this.engine.addShake(.22),this.engine.kickFov(6),this.engine.flashScreen("rgba(0, 240, 255, 0.32)",160),this.engine.spawnFloatingText(`PARRY! +${n} · +4s`,i,"#00F0FF","lg"),this.engine.host.taunt("chaseParry",{cooldown:4.5,mood:"combo"}),this._renderSubHud(),!0}onKeyDown(t){this.finished||(t.code==="KeyA"||t.code==="ArrowLeft"?(this.laneIndex=Math.max(0,this.laneIndex-1),this.engine.audio.playTone(340,.08,"triangle",.12)):t.code==="KeyD"||t.code==="ArrowRight"?(this.laneIndex=Math.min(2,this.laneIndex+1),this.engine.audio.playTone(390,.08,"triangle",.12)):(t.code==="Space"||t.code==="KeyW"||t.code==="ArrowUp")&&this.jumpY<=.05?(t.preventDefault(),this.jumpVel=14.2,this.engine.audio.playTone(520,.14,"sine",.18),this.engine.kickFov(4)):(t.code==="KeyE"||t.code==="KeyF")&&this._tryParryNearest())}onPointerDown(t,e){if(this.finished)return;this.engine.raycaster.setFromCamera(e,this.engine.camera);const i=this.wards.filter(s=>!s.shattered).map(s=>s.prism),n=this.engine.raycaster.intersectObjects(i,!1);if(n.length){this._tryParryNearest(n[0].object.userData.wardRef);return}e.x<-.28?this.laneIndex=0:e.x>.28?this.laneIndex=2:this.laneIndex=1,this._tryParryNearest()}_takeHit(t){this.invuln>0||(this.invuln=.85,this.hitsTaken++,this.engine.state.breakCombo(18),this.engine.audio.playSfx("impact",{volume:.9,rate:.85}),this.engine.addHitStop(.065),this.engine.addShake(.68),this.engine.kickFov(-8),this.engine.flashScreen("rgba(255, 17, 51, 0.56)",280),this.engine.spawnBurst(t,{color:y.crimson,secondaryColor:y.gold,count:26,speed:9}),this.engine.spawnFloatingText("IMPACT! COMBO LOST",t,"#FF1133","lg"),this.engine.host.taunt("chaseHit",{cooldown:3.5,mood:"danger"}),this._renderSubHud())}_renderSubHud(){if(!this.hudEl)return;const t=Math.max(0,Math.min(100,(this.duration-this.timeLeft)/this.duration*100));this.hudEl.innerHTML=`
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
    `}update(t,e){if(this.finished)return;this.timeLeft=Math.max(0,this.timeLeft-t),this.invuln=Math.max(0,this.invuln-t);const i=1-this.timeLeft/this.duration,n=this.speed*(1+i*.35);for(const o of this.shaders)o.uniforms.uTime&&(o.uniforms.uTime.value=e);for(const o of this.arches)o.position.z+=n*t,o.position.z>10&&(o.position.z-=128);for(const o of this.speedLines)o.position.z+=n*1.9*t,o.position.z>6&&(o.position.z-=96);this.endEye&&(this.endEye.position.z=-112+Math.pow(i,2.2)*92,this.endEye.userData.ringOuter.rotation.z=e*1.8),this.spawnTimer-=t,this.spawnTimer<=0&&this.timeLeft>2.4&&(this._spawnWave(-102),this.spawnTimer=Math.max(.68,(1.28-i*.32)*this.diff.hazardRate));const r=(Xi[this.laneIndex]-this.playerX)*Math.min(1,t*15);this.playerX+=r,(this.jumpY>0||this.jumpVel>0)&&(this.jumpY+=this.jumpVel*t,this.jumpVel-=38*t,this.jumpY<=0&&(this.jumpY=0,this.jumpVel=0)),this.runnerMarker.position.x=this.playerX;for(let o=this.obstacles.length-1;o>=0;o--){const l=this.obstacles[o];l.mesh.position.z+=n*t;const c=l.mesh.position.z;if(l.kind==="pendulum"){const h=Math.sin(e*l.swingSpeed+l.phase)*.62;l.mesh.rotation.z=h;const d=Math.sin(h)*7.6;!l.hit&&c>-.6&&c<1.8&&Math.abs(d-this.playerX)<1.75&&(l.hit=!0,this._takeHit(new P(d,2,0)))}else if(l.kind==="low_scythe"){if(!l.hit&&c>-.6&&c<1.6&&this.jumpY<1.05)l.hit=!0,this._takeHit(new P(this.playerX,1.2,0));else if(!l.hit&&c>=1.6){l.hit=!0;const h=this.engine.state.addScore(120,1,8);this.engine.spawnFloatingText(`VAULT +${h}`,new P(this.playerX,2.5,-2),"#39FF14","sm")}}else l.kind==="lane_block"&&!l.hit&&c>-.7&&c<1.7&&Math.abs(Xi[l.lane]-this.playerX)<1.42&&(l.hit=!0,this._takeHit(new P(this.playerX,2.2,0)));c>10&&(this.root.remove(l.mesh),this.obstacles.splice(o,1))}for(let o=this.wards.length-1;o>=0;o--){const l=this.wards[o];if(l.shattered){this.wards.splice(o,1);continue}l.mesh.position.z+=n*t,l.prism.rotation.y=e*4.5,l.prism.rotation.x=e*2.5,l.halo.rotation.z=-e*3.2;const c=l.mesh.position.z;if(c>-1&&c<2.2&&Math.abs(Xi[l.lane]-this.playerX)<1.45){this._tryParryNearest(l.mesh);continue}c>9&&(this.root.remove(l.mesh),this.wards.splice(o,1))}if(this.engine.camera.position.set(this.playerX,2.65+this.jumpY+Math.sin(e*15)*.08,2.4),this.engine.camera.lookAt(this.playerX*.65,2.6+this.jumpY*.35,-36),this.engine.camera.rotation.z=-r*.14,this._renderSubHud(),this.timeLeft<=0){this.finished=!0;const o=this.hitsTaken===0;o&&(this.bonusSeconds+=8,this.engine.state.addScore(600,2,25),this.engine.spawnFloatingText("FLAWLESS ENTRY! +8s BOSS TIME",null,"#FFD700","lg")),this.engine.state.data.bonusSeconds=this.bonusSeconds,this.engine.audio.playSfx("burst",{volume:.8}),this.engine.flashScreen("rgba(255, 215, 0, 0.55)",320),this.onComplete&&this.onComplete({parries:this.parries,hitsTaken:this.hitsTaken,bonusSeconds:this.bonusSeconds,flawless:o})}}dispose(){this.hudEl&&(this.hudEl.innerHTML="")}}const he=4.6,Dm=[[1,1,1,1,1,1,1,1,1],[1,2,0,5,1,5,0,0,1],[1,1,1,4,1,0,1,0,1],[1,5,0,0,0,0,1,5,1],[1,0,1,1,4,1,1,0,1],[1,0,0,5,0,0,4,0,1],[1,1,1,0,1,0,1,1,1],[1,5,0,0,1,0,5,3,1],[1,1,1,1,1,1,1,1,1]],Im=[[1,1,1,1,1,1,1,1,1,1,1],[1,2,0,5,4,0,0,5,1,0,1],[1,0,1,1,1,0,1,0,1,0,1],[1,5,0,0,1,5,1,0,4,0,1],[1,1,1,0,4,0,1,1,1,5,1],[1,5,0,0,1,0,0,5,0,0,1],[1,0,1,4,1,1,1,0,1,0,1],[1,0,0,5,0,0,4,0,1,5,1],[1,1,1,1,1,0,1,0,0,3,1],[1,1,1,1,1,1,1,1,1,1,1]];class Fm{constructor(t,e,{isFinal:i=!1,onEscaped:n}={}){this.engine=t,this.wing=e,this.isFinal=i,this.onEscaped=n,this.diff=t.state.getDifficulty(),this.grid=(i?Im:Dm).map(s=>[...s]),this.rows=this.grid.length,this.cols=this.grid[0].length,this.playerPos=new P,this.exitPos=new P,this.reaperPos=new P,this.yaw=-Math.PI/2,this.dashEnergy=100,this.flashCooldown=0,this.reaperStun=0,this.timeLeft=i?58:42,this.shardsCollected=0,this.gatesSmashed=0,this.caughtCount=0,this.finished=!1,this.heartbeatTimer=0,this.isDragging=!1,this.lastDragX=0,this.wallBoxes=[],this.gates=[],this.shards=[],this.shaders=[],this.exitEye=null,this.reaperMesh=null,this.hudEl=document.getElementById("mode-subhud"),this.proximityEl=document.getElementById("stalker-vignette")}_gridToWorld(t,e){return new P(e*he,0,t*he)}init(t){this.root=t,this.engine.scene.background=new Mt(y.obsidian),this.engine.scene.fog=new Ye(1769492,.048),this.engine.baseFov=74,t.add(new fi(y.crimson,.48)),this.torchLight=new te(y.gold,42,24,1.4),t.add(this.torchLight),this.reaperLight=new te(y.crimson,55,22,1.3),t.add(this.reaperLight);const e=this.cols*he,i=this.rows*he;this.floorMat=pi({tileScale:.45,accentA:y.crimson,accentB:this.isFinal?y.gold:this.wing.accent,pulseSpeed:3.4}),this.floorMat.uniforms.uDanger.value=.85,this.shaders.push(this.floorMat);const n=new B(new ye(e+10,i+10),this.floorMat);n.rotation.x=-Math.PI/2,n.position.set(e/2-he/2,0,i/2-he/2),t.add(n);const s=new B(new ye(e+10,i+10),new ht({color:y.plumVoid}));s.rotation.x=Math.PI/2,s.position.set(e/2-he/2,5.4,i/2-he/2),t.add(s);const r=Xe({tint:y.crimson,intensity:1.05,scale:.55});this.shaders.push(r);const o=new zt({color:y.gold,emissive:y.moltenGold,emissiveIntensity:.45,metalness:.94,roughness:.16}),l=new At(he,5.4,he),c=new At(he+.04,.22,he+.04);let h=[1,1],d=[this.rows-2,this.cols-2];for(let g=0;g<this.rows;g++)for(let v=0;v<this.cols;v++){const m=this.grid[g][v],f=this._gridToWorld(g,v);if(m===1){const S=new B(l,r);S.position.set(f.x,2.7,f.z),t.add(S);const b=new B(c,o);b.position.set(f.x,4.9,f.z);const _=new B(c,o);_.position.set(f.x,.14,f.z),t.add(b,_),this.wallBoxes.push({r:g,c:v,x:f.x,z:f.z,half:he*.5})}else if(m===2)h=[g,v],this.playerPos.set(f.x,1.9,f.z);else if(m===3)d=[g,v],this.exitPos.set(f.x,2.4,f.z);else if(m===4){const S=new Jt,b=this.grid[g][v-1]===1&&this.grid[g][v+1]===1,_=new B(new At(b?he*.92:.22,4.4,b?.22:he*.92),new ht({color:y.cyan,transparent:!0,opacity:.48}));_.position.y=2.2;const C=new B(new At(b?he*.94:.28,4.45,b?.28:he*.94),new ht({color:y.opticWhite,wireframe:!0}));C.position.y=2.2,S.add(_,C),S.position.set(f.x,0,f.z),t.add(S),this.gates.push({mesh:S,x:f.x,z:f.z,smashed:!1})}else if(m===5){const S=new B(new Te(.46,0),new ht({color:y.gold}));S.position.set(f.x,1.55,f.z);const b=new B(new Zt(.68,.05,8,20),new ht({color:y.cyan}));S.add(b),t.add(S),this.shards.push({mesh:S,x:f.x,z:f.z,collected:!1})}}const u=this._bfsPath(h,d);for(let g=0;g<u.length-1;g++){const v=this._gridToWorld(u[g][0],u[g][1]),m=this._gridToWorld(u[g+1][0],u[g+1][1]),f=new B(new Je(.36,.85,3),new ht({color:this.isFinal?y.gold:y.emerald,transparent:!0,opacity:.85}));f.position.set((v.x+m.x)*.5,.08,(v.z+m.z)*.5),f.rotation.x=Math.PI/2,f.rotation.z=-Math.atan2(m.x-v.x,m.z-v.z),t.add(f)}this.exitEye=this.engine.buildEyeOfVorath(1.85,{irisA:y.emerald,irisB:y.gold}),this.exitEye.position.copy(this.exitPos),t.add(this.exitEye);const p=new te(y.emerald,60,26,1.3);p.position.copy(this.exitPos),t.add(p),this.shaders.push(this.exitEye.userData.eyeMat,this.exitEye.userData.oilMat),this.reaperMesh=this.engine.buildOilSlickSkeleton({scale:1.52,eyeColor:y.crimson,withScythe:!0,capeColor:y.crimson}),this.reaperPos.set(this.playerPos.x-he*.2,.3,this.playerPos.z+he*2.4),this.reaperMesh.position.copy(this.reaperPos),t.add(this.reaperMesh),this.shaders.push(this.reaperMesh.userData.oilMat),this._renderSubHud(),this.engine.audio.playMusic("action"),this.engine.host.taunt("escapeStart",{cooldown:.5,mood:"danger",duration:4.4})}_bfsPath(t,e){const i=(l,c)=>`${l},${c}`,n=[t],s=new Map([[i(t[0],t[1]),null]]);for(;n.length;){const[l,c]=n.shift();if(l===e[0]&&c===e[1])break;for(const[h,d]of[[0,1],[1,0],[0,-1],[-1,0]]){const u=l+h,p=c+d;if(u<0||u>=this.rows||p<0||p>=this.cols||this.grid[u][p]===1)continue;const g=i(u,p);s.has(g)||(s.set(g,[l,c]),n.push([u,p]))}}const r=[];let o=e;for(;o;)r.push(o),o=s.get(i(o[0],o[1]));return r.reverse()}_canStandAt(t,e,i=.72){for(const n of this.wallBoxes)if(Math.abs(t-n.x)<n.half+i&&Math.abs(e-n.z)<n.half+i)return!1;return!0}triggerPrismFlash(){this.flashCooldown>0||this.finished||(this.flashCooldown=6.5,this.reaperStun=3.2,this.engine.audio.playSfx("burst",{volume:.85,rate:1.25}),this.engine.flashScreen("rgba(0, 240, 255, 0.62)",260),this.engine.addShake(.32),this.engine.kickFov(10),this.engine.spawnBurst(this.reaperPos.clone().add(new P(0,2.2,0)),{color:y.cyan,secondaryColor:y.opticWhite,count:34,speed:10}),this.engine.spawnFloatingText("PRISM FLASH! REAPER STUNNED 3.2s",null,"#00F0FF","lg"),this.engine.state.addScore(180,1,10))}onPointerDown(t){this.isDragging=!0,this.lastDragX=t.clientX}onPointerMove(t){if(!this.isDragging)return;const e=t.clientX-this.lastDragX;this.lastDragX=t.clientX,this.yaw-=e*.0065}onPointerUp(){this.isDragging=!1}onKeyDown(t){t.code==="Space"&&(t.preventDefault(),this.triggerPrismFlash())}_drawMinimap(){const t=document.getElementById("escape-minimap");if(!t)return;const e=t.getContext("2d"),i=12;t.width=this.cols*i,t.height=this.rows*i,e.fillStyle="#050508",e.fillRect(0,0,t.width,t.height);for(let r=0;r<this.rows;r++)for(let o=0;o<this.cols;o++){const l=this.grid[r][o];l===1?(e.fillStyle="#2B0057",e.fillRect(o*i,r*i,i-1,i-1)):l===3&&(e.fillStyle="#00FF88",e.fillRect(o*i+1,r*i+1,i-2,i-2))}e.fillStyle="#FFD700";for(const r of this.shards)r.collected||e.fillRect(r.x/he*i+3,r.z/he*i+3,5,5);e.fillStyle=this.reaperStun>0?"#00F0FF":"#FF1133",e.beginPath(),e.arc((this.reaperPos.x/he+.5)*i,(this.reaperPos.z/he+.5)*i,4.4,0,Math.PI*2),e.fill();const n=(this.playerPos.x/he+.5)*i,s=(this.playerPos.z/he+.5)*i;e.fillStyle="#FFFFFF",e.beginPath(),e.arc(n,s,4,0,Math.PI*2),e.fill(),e.strokeStyle="#00F0FF",e.lineWidth=2,e.beginPath(),e.moveTo(n,s),e.lineTo(n-Math.sin(this.yaw)*8,s-Math.cos(this.yaw)*8),e.stroke()}_renderSubHud(){if(!this.hudEl)return;const t=Math.hypot(this.exitPos.x-this.playerPos.x,this.exitPos.z-this.playerPos.z),e=Math.hypot(this.reaperPos.x-this.playerPos.x,this.reaperPos.z-this.playerPos.z),i=this.flashCooldown<=0;if(!document.getElementById("escape-minimap"))this.hudEl.innerHTML=`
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
      `;else{const n=document.getElementById("esc-clock"),s=document.getElementById("esc-exit"),r=document.getElementById("esc-reaper"),o=document.getElementById("esc-dash"),l=document.getElementById("esc-flash"),c=document.getElementById("esc-shards");n&&(n.textContent=`${this.timeLeft.toFixed(1)}s`),s&&(s.textContent=`${t.toFixed(0)}m`),r&&(r.textContent=this.reaperStun>0?`STUN ${this.reaperStun.toFixed(1)}s`:`${e.toFixed(0)}m`),o&&(o.textContent=`${Math.round(this.dashEnergy)}%`),l&&(l.textContent=i?"READY [SPACE]":`${this.flashCooldown.toFixed(1)}s`),c&&(c.textContent=`${this.shardsCollected}`)}this._drawMinimap()}update(t,e){if(this.finished)return;this.timeLeft=Math.max(0,this.timeLeft-t),this.flashCooldown=Math.max(0,this.flashCooldown-t),this.reaperStun=Math.max(0,this.reaperStun-t);for(const m of this.shaders)m.uniforms.uTime&&(m.uniforms.uTime.value=e);const i=2.45;(this.engine.keys.has("KeyQ")||this.engine.keys.has("ArrowLeft"))&&(this.yaw+=i*t),(this.engine.keys.has("KeyE")||this.engine.keys.has("ArrowRight"))&&(this.yaw-=i*t);const n=new P(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),s=new P(Math.cos(this.yaw),0,-Math.sin(this.yaw)),r=new P;(this.engine.keys.has("KeyW")||this.engine.keys.has("ArrowUp"))&&r.add(n),(this.engine.keys.has("KeyS")||this.engine.keys.has("ArrowDown"))&&r.sub(n),this.engine.keys.has("KeyD")&&r.add(s),this.engine.keys.has("KeyA")&&r.sub(s);const l=(this.engine.keys.has("ShiftLeft")||this.engine.keys.has("ShiftRight"))&&r.lengthSq()>0&&this.dashEnergy>2;l?(this.dashEnergy=Math.max(0,this.dashEnergy-46*t),this.engine.fovOffset+=(11-this.engine.fovOffset)*Math.min(1,t*8)):this.dashEnergy=Math.min(100,this.dashEnergy+18*t);const c=l?11.8:7.4;if(r.lengthSq()>0){r.normalize().multiplyScalar(c*t);const m=this.playerPos.x+r.x,f=this.playerPos.z+r.z;this._canStandAt(m,this.playerPos.z)&&(this.playerPos.x=m),this._canStandAt(this.playerPos.x,f)&&(this.playerPos.z=f)}for(const m of this.gates)if(!m.smashed&&Math.hypot(this.playerPos.x-m.x,this.playerPos.z-m.z)<2.2){m.smashed=!0,this.gatesSmashed++,this.root.remove(m.mesh),this.engine.audio.playSfx("slash",{volume:.78,rate:.95}),this.engine.addShake(.3),this.engine.kickFov(6),this.engine.spawnBurst(new P(m.x,2.1,m.z),{color:y.cyan,secondaryColor:y.opticWhite,count:34,speed:11,scale:1.4});const f=this.engine.state.addScore(150,1,10);this.engine.spawnFloatingText(`MIRROR SHATTER +${f}`,null,"#00F0FF","md")}for(const m of this.shards)if(!m.collected&&(m.mesh.rotation.y=e*3,m.mesh.position.y=1.55+Math.sin(e*4+m.x)*.22,Math.hypot(this.playerPos.x-m.x,this.playerPos.z-m.z)<1.85)){m.collected=!0,this.shardsCollected++,this.dashEnergy=Math.min(100,this.dashEnergy+45),this.flashCooldown=Math.max(0,this.flashCooldown-2),this.root.remove(m.mesh),this.engine.audio.playComboChime(this.engine.state.data.combo+2),this.engine.spawnBurst(new P(m.x,1.6,m.z),{color:y.gold,secondaryColor:y.cyan,count:18,speed:7});const f=this.engine.state.addScore(300,1,14);this.engine.spawnFloatingText(`SOUL SHARD +${f}`,null,"#FFD700","md")}const h=this.playerPos.x-this.reaperPos.x,d=this.playerPos.z-this.reaperPos.z,u=Math.hypot(h,d);if(this.reaperStun<=0&&u>.1){const m=this.diff.stalkerSpeed*(this.isFinal?1.12:1);this.reaperPos.x+=h/u*m*t,this.reaperPos.z+=d/u*m*t}this.reaperMesh.position.set(this.reaperPos.x,.35+Math.sin(e*4.5)*.28,this.reaperPos.z),this.reaperMesh.lookAt(this.playerPos.x,1.8,this.playerPos.z),this.reaperMesh.userData.oilMat.uniforms.uAlert.value=this.reaperStun>0?0:.65+Math.sin(e*12)*.35,this.reaperLight.position.set(this.reaperPos.x,2.8,this.reaperPos.z),this.reaperLight.color.setHex(this.reaperStun>0?y.cyan:y.crimson);const p=Math.max(0,Math.min(1,1-(u-2)/14));if(this.proximityEl&&(this.proximityEl.style.opacity=(p*.92).toFixed(2)),this.heartbeatTimer-=t,p>.2&&this.heartbeatTimer<=0&&(this.engine.audio.playHeartbeat(p*.85),this.heartbeatTimer=Math.max(.32,.98-p*.62)),u<1.55&&this.reaperStun<=0&&(this.caughtCount++,this.reaperStun=2.6,this.reaperPos.set(this.playerPos.x-h/Math.max(.1,u)*7.5,.3,this.playerPos.z-d/Math.max(.1,u)*7.5),this.timeLeft=Math.max(5,this.timeLeft-5),this.engine.state.breakCombo(25),this.engine.audio.playSfx("impact",{volume:1,rate:.68}),this.engine.addShake(.9),this.engine.addHitStop(.08),this.engine.flashScreen("rgba(255, 17, 51, 0.78)",380),this.engine.spawnFloatingText("REAPER STRIKE! -5s",null,"#FF1133","lg"),this.engine.host.taunt("escapeCaught",{cooldown:3,mood:"danger"})),this.exitEye.lookAt(this.playerPos.x,2.2,this.playerPos.z),this.exitEye.userData.ringOuter.rotation.z=e*2.4,Math.hypot(this.exitPos.x-this.playerPos.x,this.exitPos.z-this.playerPos.z)<2.6){this.finished=!0,this.engine.state.data.escapesCleared++;const m=Math.round(this.timeLeft*35),f=this.engine.state.addScore(900+m,3,40);this.engine.audio.playSfx("portal",{volume:.95,rate:1.15}),this.engine.flashScreen("rgba(0, 255, 136, 0.65)",420),this.engine.spawnFloatingText(`ESCAPED! +${f}`,null,"#00FF88","lg"),this.proximityEl&&(this.proximityEl.style.opacity="0"),this.onEscaped&&this.onEscaped({timeLeft:this.timeLeft,shardsCollected:this.shardsCollected,gatesSmashed:this.gatesSmashed,caughtCount:this.caughtCount,timedOut:!1});return}if(this.timeLeft<=0){this.finished=!0,this.proximityEl&&(this.proximityEl.style.opacity="0"),this.onEscaped&&this.onEscaped({timeLeft:0,shardsCollected:this.shardsCollected,gatesSmashed:this.gatesSmashed,caughtCount:this.caughtCount,timedOut:!0});return}const v=r.lengthSq()>0?Math.sin(e*(l?18:12))*.14:Math.sin(e*2.2)*.03;this.engine.camera.position.set(this.playerPos.x,2+v,this.playerPos.z),this.engine.camera.lookAt(this.playerPos.x-Math.sin(this.yaw)*10,1.95+v*.3,this.playerPos.z-Math.cos(this.yaw)*10),this.torchLight.position.set(this.playerPos.x,2.5,this.playerPos.z),this._renderSubHud()}dispose(){this.hudEl&&(this.hudEl.innerHTML=""),this.proximityEl&&(this.proximityEl.style.opacity="0")}}function Hs(a=1337){let t=a>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Sa(a,t){for(let e=a.length-1;e>0;e--){const i=Math.floor(t()*(e+1));[a[e],a[i]]=[a[i],a[e]]}return a}function Um(a,t){if(!a.length)return!1;const e=new Set(a),i=new Set([a[0]]),n=[a[0]];for(;n.length;){const s=n.shift(),r=Math.floor(s/t),o=s%t,l=[r>0?s-t:-1,s+t,o>0?s-1:-1,o<t-1?s+1:-1];for(const c of l)e.has(c)&&!i.has(c)&&(i.add(c),n.push(c))}return i.size===e.size}function Xn(a,t,e){const i=Math.floor(a/e),n=a%e,s=[];return i>0&&s.push(a-e),i<t-1&&s.push(a+e),n>0&&s.push(a-1),n<e-1&&s.push(a+1),s}function Nm(a=1,t=Date.now()){const e=Hs(t),i=4,n=a===1?4:5,s=a===1?4:5,r=i*n/s,o=a===1?{skull:2,crown:1,grave:1}:{skull:2,crown:2,grave:1},l=i*n;let c=null;for(let p=0;p<250&&!c;p++){const g=new Int8Array(l).fill(-1),v=[];let m=!0;for(let f=0;f<r;f++){let S=-1,b=99;const _=[];for(let R=0;R<l;R++)if(g[R]===-1){const A=Xn(R,i,n).filter(L=>g[L]===-1).length;A<b?(b=A,_.length=0,_.push(R)):A===b&&_.push(R)}if(!_.length){m=!1;break}S=_[Math.floor(e()*_.length)];const C=[S];for(g[S]=f;C.length<s;){const R=new Set;for(const w of C)for(const M of Xn(w,i,n))g[M]===-1&&R.add(M);if(!R.size){m=!1;break}const A=Array.from(R);Sa(A,e),A.sort((w,M)=>{const D=Xn(w,i,n).filter(N=>g[N]===-1).length,F=Xn(M,i,n).filter(N=>g[N]===-1).length;return D-F});const L=e()<.72?A[0]:A[Math.min(1,A.length-1)];g[L]=f,C.push(L)}if(!m)break;v.push(C)}m&&v.length===r&&(c=v)}if(!c){c=[];for(let p=0;p<i;p++){const g=[];for(let v=0;v<n;v++)g.push(p*n+v);c.push(g)}}const h=new Array(l),d=[];for(const[p,g]of Object.entries(o))for(let v=0;v<g;v++)d.push(p);for(const p of c){const g=Sa([...d],e);for(let v=0;v<p.length;v++)h[p[v]]=g[v]}const u=new Set;if(a>=2){const p=Sa(Array.from({length:l},(g,v)=>v),e);u.add(p[0]),u.add(p[1])}return{phase:a,rows:i,cols:n,sliceSize:s,sliceCount:r,quota:o,symbols:h,solutionSlices:c,candles:Array.from(u),acid:new Array(l).fill(!1),sliced:new Array(l).fill(!1),slicesCleared:0}}function zl(a,t){const e=Array.from(new Set(t));if(e.length!==a.sliceSize)return{valid:!1,reason:`Select ${a.sliceSize} connected tiles (${e.length}/${a.sliceSize})`};for(const n of e){if(n<0||n>=a.rows*a.cols)return{valid:!1,reason:"Out of bounds"};if(a.sliced[n])return{valid:!1,reason:"Tile already carved"}}if(!Um(e,a.cols))return{valid:!1,reason:"Slice must be orthogonally connected!"};const i={skull:0,crown:0,grave:0};for(const n of e)i[a.symbols[n]]=(i[a.symbols[n]]||0)+1;for(const[n,s]of Object.entries(a.quota))if((i[n]||0)!==s)return{valid:!1,reason:`Need ${a.quota.skull} Skull · ${a.quota.crown} Crown · ${a.quota.grave} Grave`};return{valid:!0,reason:"EXACT BALANCE!"}}function qo(a){for(const n of a.solutionSlices)if(n.every(s=>!a.sliced[s]))return[...n];const t=a.rows*a.cols,e=4e3;let i=0;for(let n=0;n<t;n++){if(a.sliced[n])continue;const s=[[n]];for(;s.length&&i<e;){i++;const r=s.pop();if(r.length===a.sliceSize){if(zl(a,r).valid)return r;continue}const o={skull:0,crown:0,grave:0};let l=!1;for(const d of r){const u=a.symbols[d];if(o[u]++,o[u]>a.quota[u]){l=!0;break}}if(l)continue;const c=new Set(r),h=new Set;for(const d of r)for(const u of Xn(d,a.rows,a.cols))!a.sliced[u]&&!c.has(u)&&u>n&&h.add(u);for(const d of h)s.push([...r,d])}}return null}const Tt=Object.freeze({EMPTY:0,PLAYER:1,VORATH:2,WALL:3,SPORE:4});function Om(a=1){const t=a===1?5:7,e=new Uint8Array(t*t),i=(n,s)=>n*t+s;return e[i(0,0)]=Tt.PLAYER,e[i(t-1,t-1)]=Tt.PLAYER,e[i(0,t-1)]=Tt.VORATH,e[i(t-1,0)]=Tt.VORATH,a===1?e[i(2,2)]=Tt.SPORE:(e[i(1,3)]=Tt.WALL,e[i(5,3)]=Tt.WALL,e[i(3,1)]=Tt.WALL,e[i(3,5)]=Tt.WALL,e[i(3,3)]=Tt.SPORE,e[i(2,2)]=Tt.SPORE,e[i(4,4)]=Tt.SPORE),{size:t,phase:a,cells:e}}function Yn(a,t){const{size:e,cells:i}=a,n=[],s=new Set;for(let r=0;r<e;r++)for(let o=0;o<e;o++){const l=r*e+o;if(i[l]===t)for(let c=-2;c<=2;c++)for(let h=-2;h<=2;h++){if(c===0&&h===0)continue;const d=r+c,u=o+h;if(d<0||d>=e||u<0||u>=e)continue;const p=d*e+u;if(i[p]!==Tt.EMPTY&&i[p]!==Tt.SPORE)continue;const g=Math.max(Math.abs(c),Math.abs(h));g===1?s.has(p)||(s.add(p),n.push({from:l,to:p,isJump:!1,hitsSpore:i[p]===Tt.SPORE})):g===2&&n.push({from:l,to:p,isJump:!0,hitsSpore:i[p]===Tt.SPORE})}}return n}function Bm(a,t,e){const{size:i,cells:n}=a;if(n[t]!==e)return[];const s=Math.floor(t/i),r=t%i,o=[];for(let l=-2;l<=2;l++)for(let c=-2;c<=2;c++){if(l===0&&c===0)continue;const h=s+l,d=r+c;if(h<0||h>=i||d<0||d>=i)continue;const u=h*i+d;if(n[u]!==Tt.EMPTY&&n[u]!==Tt.SPORE)continue;const p=Math.max(Math.abs(l),Math.abs(c));o.push({from:t,to:u,isJump:p===2,hitsSpore:n[u]===Tt.SPORE})}return o}function Os(a,t,e){const i=e===Tt.PLAYER?Tt.VORATH:Tt.PLAYER,n=new Uint8Array(a.cells),{size:s}=a,r=n[t.to]===Tt.SPORE;t.isJump&&(n[t.from]=Tt.EMPTY),n[t.to]=e;const o=[],l=[],c=Math.floor(t.to/s),h=t.to%s,d=(u,p)=>{l.push(u*s+p);for(let g=-1;g<=1;g++)for(let v=-1;v<=1;v++){const m=u+g,f=p+v;if(m<0||m>=s||f<0||f>=s)continue;const S=m*s+f;n[S]===i||n[S]===Tt.EMPTY?(n[S]=e,o.push(S)):n[S]===Tt.SPORE&&(n[S]=e,o.push(S),d(m,f))}};if(r)d(c,h);else for(let u=-1;u<=1;u++)for(let p=-1;p<=1;p++){if(u===0&&p===0)continue;const g=c+u,v=h+p;if(g<0||g>=s||v<0||v>=s)continue;const m=g*s+v;n[m]===i&&(n[m]=e,o.push(m))}return{board:{...a,cells:n},converted:o,sporeBlasts:l}}function km(a,t,e=Tt.PLAYER){const{size:i,cells:n}=a,s=new Uint8Array(n),r=Math.floor(t/i),o=t%i,l=[],c=[[0,0],[-1,0],[1,0],[0,-1],[0,1]];for(const[h,d]of c){const u=r+h,p=o+d;if(u<0||u>=i||p<0||p>=i)continue;const g=u*i+p;s[g]!==Tt.WALL&&(s[g]!==e&&l.push(g),s[g]=e)}return{board:{...a,cells:s},converted:l}}function ur(a){let t=0,e=0,i=0,n=0;for(const r of a.cells)r===Tt.PLAYER?t++:r===Tt.VORATH?e++:r===Tt.EMPTY?i++:r===Tt.SPORE&&n++;const s=t+e+i+n;return{player:t,vorath:e,empty:i+n,playable:s}}function Ko(a){const t=ur(a);return t.vorath-t.player}function zm(a,t=1,e=Math.random){const i=Yn(a,Tt.VORATH);if(!i.length)return null;const n=i.map(l=>{const c=Os(a,l,Tt.VORATH),h=c.converted.length*2.2+(l.isJump?0:1.15)+c.sporeBlasts.length*3.5+e()*.25;return{move:l,res:c,immediate:h}});if(n.sort((l,c)=>c.immediate-l.immediate),t<=1)return n[0].move;const s=n.slice(0,14);let r=s[0].move,o=-1/0;for(const l of s){const c=Yn(l.res.board,Tt.PLAYER);let h=Ko(l.res.board);if(c.length){let u=-1/0;for(const p of c){const g=Os(l.res.board,p,Tt.PLAYER),v=g.converted.length*2+(p.isJump?0:1)+g.sporeBlasts.length*3;v>u&&(u=v,h=Ko(g.board))}}else h+=100;const d=h+(l.move.isJump?0:.4)+e()*.15;d>o&&(o=d,r=l.move)}return r}function Hl(a,t=[],e=new Set){const i=new Int8Array(a).fill(-1);for(const[r,o]of t){if(r<0||r>=a||o<0||o>=a||e.has(r*a+o)||i[r]!==-1&&i[r]!==o)return null;i[r]=o}for(let r=0;r<t.length;r++)for(let o=r+1;o<t.length;o++){const[l,c]=t[r],[h,d]=t[o];if(l===h||c===d||Math.abs(l-h)===Math.abs(c-d))return null}const n=(r,o)=>{if(e.has(r*a+o))return!1;for(let l=0;l<a;l++){if(l===r||i[l]===-1)continue;const c=i[l];if(c===o||Math.abs(l-r)===Math.abs(c-o))return!1}return!0};function s(r){if(r===a)return!0;if(i[r]!==-1)return s(r+1);for(let o=0;o<a;o++)if(n(r,o)){if(i[r]=o,s(r+1))return!0;i[r]=-1}return!1}return s(0)?Array.from(i,(r,o)=>[o,r]):null}function $o(a){const t=[];for(let e=0;e<a.length;e++)for(let i=e+1;i<a.length;i++){const[n,s]=a[e],[r,o]=a[i];(n===r||s===o||Math.abs(n-r)===Math.abs(s-o))&&t.push([e,i])}return t}function Hm(a=1,t=Date.now()){const e=Hs(t),i=a===1?5:6,n=[];for(let o=0;o<i;o++)for(let l=0;l<i;l++){const c=Hl(i,[[o,l]]);c&&n.push({relic:[o,l],solution:c})}const s=n[Math.floor(e()*n.length)],r=a===1?[s.relic]:[s.relic];return{n:i,phase:a,locked:r,solution:s.solution}}const Vn=Object.freeze([{index:0,label:"D4",key:"A",num:"1",freq:293.66,color:16716083,hex:"#FF1133"},{index:1,label:"E4",key:"S",num:"2",freq:329.63,color:16733440,hex:"#FF5500"},{index:2,label:"F4",key:"D",num:"3",freq:349.23,color:16766720,hex:"#FFD700"},{index:3,label:"G4",key:"F",num:"4",freq:392,color:3800852,hex:"#39FF14"},{index:4,label:"A4",key:"G",num:"5",freq:440,color:65416,hex:"#00FF88"},{index:5,label:"Bb4",key:"H",num:"6",freq:466.16,color:61695,hex:"#00F0FF"},{index:6,label:"C#5",key:"J",num:"7",freq:554.37,color:22015,hex:"#0055FF"},{index:7,label:"D5",key:"K",num:"8",freq:587.33,color:16711833,hex:"#FF0099"}]);function Gm(a=Date.now()){const t=Hs(a),e=[4,5,6],i=[0,4,5,4,6,7];return e.map((n,s)=>{if(s===0)return[0,4,5+Math.floor(t()*2),7].slice(0,n);const r=[];let o=s===1?4:7;for(let l=0;l<n;l++)if(l===0&&t()<.6)r.push(i[l]),o=i[l];else{let c=Math.floor(t()*8),h=0;for(;(c===o||Math.abs(c-o)>4)&&h<12;)c=Math.floor(t()*8),h++;r.push(c),o=c}return r})}function Vm(a="overdrive",t=Date.now()){const e=Hs(t),i=a==="initiate"?14:a==="nightmare"?22:18,n=a==="initiate"?1.15:a==="nightmare"?.72:.92,s=[];let r=1.6,o=-1;for(let l=0;l<i;l++){const c=l>2&&l%5===4;let h=Math.floor(e()*8);h===o&&(h=(h+2)%8),o=h,s.push({id:l,lane:h,hitTime:Number(r.toFixed(3)),isHazard:c,judged:!1,result:null}),r+=n*(c?1.12:.85+e()*.25)}return s}const Gl=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];function Wm(a=1){const t=new Uint8Array(9);return a===1?(t[0]=1,t[6]=1,t[2]=2,t[8]=2):(t[0]=1,t[2]=1,t[6]=2,t[8]=2),{rows:3,cols:3,phase:a,cells:t,goalGold:[6,8],goalMagenta:[0,2]}}function jo(a,t){if(a.cells[t]===0)return[];const e=Math.floor(t/a.cols),i=t%a.cols,n=[];for(const[s,r]of Gl){const o=e+s,l=i+r;if(o<0||o>=a.rows||l<0||l>=a.cols)continue;const c=o*a.cols+l;a.cells[c]===0&&n.push(c)}return n}function fr(a){return a.goalGold.every(t=>a.cells[t]===1)&&a.goalMagenta.every(t=>a.cells[t]===2)}function Zo(a){if(fr(a))return null;const t=o=>Array.from(o).join(""),e=new Uint8Array(9);for(const o of a.goalGold)e[o]=1;for(const o of a.goalMagenta)e[o]=2;const i=t(e),n=t(a.cells),s=new Set([n]),r=[{cells:new Uint8Array(a.cells),firstMove:null,dist:0}];for(;r.length;){const o=r.shift();for(let l=0;l<9;l++){if(o.cells[l]===0)continue;const c=Math.floor(l/3),h=l%3;for(const[d,u]of Gl){const p=c+d,g=h+u;if(p<0||p>=3||g<0||g>=3)continue;const v=p*3+g;if(o.cells[v]!==0)continue;const m=new Uint8Array(o.cells);m[v]=m[l],m[l]=0;const f=t(m);if(s.has(f))continue;const S=o.firstMove||{from:l,to:v};if(f===i)return{...S,movesRemaining:o.dist+1};s.add(f),r.push({cells:m,firstMove:S,dist:o.dist+1})}}}return null}const Xm={N:[-1,0],E:[0,1],S:[1,0],W:[0,-1]},Ym={E:"N",N:"E",W:"S",S:"W"},qm={E:"S",S:"E",W:"N",N:"W"};function Km(a=1){if(a===1){const o={"0,3":2,"2,3":1,"2,1":1,"4,1":2,"1,0":2,"3,4":1},l=["0,1","2,2","4,3"],c=["1,2","3,2"],h={};for(const[d,u]of Object.entries(o))h[d]=d==="0,3"?u:u===1?2:1;return{size:5,phase:a,emitters:[{id:"cyan",r:0,c:0,dir:"E",color:61695,hex:"#00F0FF"}],targets:l,walls:c,mirrors:h,solutionMirrors:o}}const t=6,e={"0,4":2,"3,4":1,"3,1":1,"5,1":2,"5,2":2,"1,2":1,"1,5":2,"2,0":1,"4,5":1},i=["0,1","2,4","3,2","5,4","4,2","1,3"],n=["2,1","4,4"],s={};for(const[r,o]of Object.entries(e))s[r]=r==="5,1"?o:o===1?2:1;return{size:t,phase:a,emitters:[{id:"cyan",r:0,c:0,dir:"E",color:61695,hex:"#00F0FF"},{id:"magenta",r:5,c:5,dir:"W",color:16711833,hex:"#FF0099"}],targets:i,walls:n,mirrors:s,solutionMirrors:e}}function $m(a,t=null){const e=t||a.mirrors,i=new Set(a.walls),n=new Set(a.targets),s=new Set,r=[];for(const o of a.emitters){let l=o.r,c=o.c,h=o.dir;const d=new Set,u=[[l,c]];for(let p=0;p<a.size*a.size*4;p++){const g=`${l},${c},${h}`;if(d.has(g))break;d.add(g);const v=`${l},${c}`;if(i.has(v))break;n.has(v)&&s.add(v);const m=e[v];m===1?h=Ym[h]:m===2&&(h=qm[h]);const[f,S]=Xm[h],b=l+f,_=c+S;if(b<0||b>=a.size||_<0||_>=a.size){u.push([l+f*.52,c+S*.52]);break}if(i.has(`${b},${_}`)){u.push([l+f*.44,c+S*.44]);break}l=b,c=_,u.push([l,c])}r.push({emitter:o,points:u})}return{beams:r,litTargets:Array.from(s),solved:a.targets.every(o=>s.has(o))}}function Jo(a,t=!1){const e=document.createElement("canvas");e.width=256,e.height=256;const i=e.getContext("2d"),n=i.createRadialGradient(128,118,22,128,128,150);if(a==="skull"?(n.addColorStop(0,"#3D002A"),n.addColorStop(1,"#090214")):a==="crown"?(n.addColorStop(0,"#3B2400"),n.addColorStop(1,"#0B0416")):(n.addColorStop(0,"#002D3E"),n.addColorStop(1,"#060314")),i.fillStyle=n,i.fillRect(0,0,256,256),i.strokeStyle=t?"#39FF14":"#FFD700",i.lineWidth=10,i.strokeRect(12,12,232,232),i.strokeStyle=a==="skull"?"#FF0099":a==="crown"?"#FFD700":"#00F0FF",i.lineWidth=4,i.strokeRect(24,24,208,208),i.save(),i.translate(128,128),i.shadowBlur=22,a==="skull"){i.shadowColor="#FF0099",i.fillStyle="#FFFFFF",i.beginPath(),i.arc(0,-14,52,Math.PI*.85,Math.PI*2.15),i.lineTo(34,48),i.lineTo(-34,48),i.closePath(),i.fill(),i.strokeStyle="#FF0099",i.lineWidth=6,i.stroke(),i.fillStyle="#FF0099",i.beginPath(),i.arc(-20,-10,14,0,Math.PI*2),i.arc(20,-10,14,0,Math.PI*2),i.fill(),i.fillStyle="#090214",i.beginPath(),i.moveTo(0,6),i.lineTo(8,22),i.lineTo(-8,22),i.closePath(),i.fill(),i.strokeStyle="#090214",i.lineWidth=5;for(const r of[-16,0,16])i.beginPath(),i.moveTo(r,31),i.lineTo(r,48),i.stroke()}else if(a==="crown"){i.shadowColor="#FFD700",i.fillStyle="#FFD700",i.beginPath(),i.moveTo(-64,44),i.lineTo(-70,-34),i.lineTo(-26,6),i.lineTo(0,-56),i.lineTo(26,6),i.lineTo(70,-34),i.lineTo(64,44),i.closePath(),i.fill(),i.strokeStyle="#FFFFFF",i.lineWidth=5,i.stroke();const r=[[-36,26,"#FF1133"],[0,26,"#00F0FF"],[36,26,"#FF0099"]];for(const[o,l,c]of r)i.fillStyle=c,i.beginPath(),i.arc(o,l,10,0,Math.PI*2),i.fill()}else i.shadowColor="#00F0FF",i.fillStyle="#00F0FF",i.beginPath(),i.moveTo(-48,54),i.lineTo(-48,-12),i.arc(0,-12,48,Math.PI,0,!1),i.lineTo(48,54),i.closePath(),i.fill(),i.strokeStyle="#FFFFFF",i.lineWidth=6,i.stroke(),i.fillStyle="#09041A",i.fillRect(-8,-42,16,66),i.fillRect(-26,-24,52,14);i.restore(),t&&(i.fillStyle="#39FF14",i.beginPath(),i.arc(214,44,18,0,Math.PI*2),i.fill(),i.fillStyle="#FFFFFF",i.beginPath(),i.arc(214,44,7,0,Math.PI*2),i.fill());const s=new xh(e);return s.colorSpace=De,s}class Vl{constructor(t,e,{bonusSeconds:i=0,onWin:n,onFail:s}={}){this.engine=t,this.wing=e,this.bonusSeconds=i,this.onWin=n,this.onFail=s,this.diff=t.state.getDifficulty(),this.phase=1,this.wingScore=0,this.timeLeft=Math.round(72*this.diff.timeMult)+i,this.board=null,this.selected=[],this.hintCells=[],this.hintTimer=0,this.isDragging=!1,this.tileMeshes=[],this.boardGroup=null,this.acidTimer=5.5,this.finished=!1,this.shaders=[],this.iconTex={},this.statusMsg="Click or drag 4 connected tiles matching the guest quota!",this.hudEl=document.getElementById("mode-subhud")}init(t){this.root=t,this.engine.scene.background=new Mt(y.obsidian),this.engine.scene.fog=new Ye(1638936,.024),this.engine.baseFov=54,t.add(new fi(y.magenta,.65));const e=new te(y.gold,70,42,1.3);e.position.set(0,10,6);const i=new te(y.cyan,45,36,1.4);i.position.set(-10,6,2);const n=new te(y.crimson,48,36,1.4);n.position.set(10,6,2),t.add(e,i,n);const s=pi({tileScale:.4,accentA:y.crimson,accentB:y.gold});this.shaders.push(s);const r=new B(new ye(46,46),s);r.rotation.x=-Math.PI/2,r.position.y=-2.2,t.add(r);const o=this.engine.buildMuralBackdrop(this.wing.mural,25,13.8,y.crimson);o.position.set(0,4.9,-11.2),t.add(o),this.watchEye=this.engine.buildEyeOfVorath(1.15,{irisA:y.crimson,irisB:y.gold}),this.watchEye.position.set(0,8.6,-7.8),t.add(this.watchEye),this.shaders.push(this.watchEye.userData.eyeMat,this.watchEye.userData.oilMat);const l=new zt({color:y.gold,emissive:y.moltenGold,emissiveIntensity:.4,metalness:.96,roughness:.14});for(const c of[-6.8,6.8]){const h=new B(new le(.16,.42,3.6,8),l);h.position.set(c,.2,-1.6);const d=new B(new Je(.24,.72,6),new ht({color:y.cyan}));d.position.set(c,2.35,-1.6),t.add(h,d)}for(const c of["skull","crown","grave"])this.iconTex[c]=Jo(c,!1),this.iconTex[`${c}_candle`]=Jo(c,!0);this.boardGroup=new Jt,t.add(this.boardGroup),this._startPhase(1),this.engine.audio.playMusic("puzzle"),this.engine.host.say(this.wing.introLine,{mood:"intro",duration:5.2})}_startPhase(t){this.phase=t,this.selected=[],this.hintCells=[],this.hintTimer=0,this.acidTimer=t===2?4.8*this.diff.hazardRate:999,this.board=Nm(t,Date.now()+t*997),this._rebuildBoardMeshes(),this.statusMsg=t===1?`PHASE I: Carve ${this.board.sliceCount} connected slices of 4 (2 Skulls · 1 Crown · 1 Grave)`:"PHASE II OVERDRIVE: Carve 4 slices of 5 (2 Skulls · 2 Crowns · 1 Grave) — DODGE ACID!",this._renderSubHud()}_rebuildBoardMeshes(){for(;this.boardGroup.children.length;){const p=this.boardGroup.children[0];this.boardGroup.remove(p)}this.tileMeshes=[];const{rows:t,cols:e,symbols:i,candles:n}=this.board,s=1.72,r=(e-1)*s/2,o=(t-1)*s/2,l=e*s+1.5,c=t*s+1.4,h=new B(new At(l,.45,c),Xe({tint:y.crimson,intensity:1}));h.position.y=-.35,this.shaders.push(h.material);const d=new B(new At(l+.28,.22,c+.28),new zt({color:y.gold,emissive:y.moltenGold,emissiveIntensity:.4,metalness:.96,roughness:.14}));d.position.y=-.18,this.boardGroup.add(h,d);const u=new zt({color:y.plumVoid,emissive:y.crimson,emissiveIntensity:.22,metalness:.72,roughness:.28});for(let p=0;p<t;p++)for(let g=0;g<e;g++){const v=p*e+g,m=i[v],f=n.includes(v),S=new ht({map:this.iconTex[f?`${m}_candle`:m],color:16777215}),b=u.clone(),_=new At(1.54,.88,1.54),C=new B(_,[b,b,S,b,b,b]),R=g*s-r,A=p*s-o+.45;C.position.set(R,.36,A),C.userData={idx:v,baseY:.36,sideMat:b,topMat:S,hasCandle:f};const L=new B(new ci(.92,1.12,4),new ht({color:y.gold,side:fe,transparent:!0,opacity:0}));if(L.rotation.x=-Math.PI/2,L.rotation.z=Math.PI/4,L.position.y=.46,C.add(L),C.userData.ring=L,f){const w=new B(new le(.08,.09,.55,8),new zt({color:y.gold,metalness:.95,roughness:.15}));w.position.set(.52,.72,-.52);const M=new B(new Je(.11,.28,5),new ht({color:y.acidLime}));M.position.set(.52,1.12,-.52),C.add(w,M)}this.boardGroup.add(C),this.tileMeshes.push(C)}this.engine.camera.position.set(0,this.phase===1?6.6:7.2,this.phase===1?9.6:10.6),this.engine.camera.lookAt(0,1.05,-1.6)}_toggleTile(t,e=!1){if(this.finished||this.board.sliced[t])return;const i=this.selected.indexOf(t);if(i!==-1)e||(this.selected.splice(i,1),this.engine.audio.playTone(300,.06,"triangle",.1));else{if(this.selected.length>=this.board.sliceSize)return;this.selected.push(t);const n=[349,440,523,587,698][Math.min(4,this.selected.length-1)];this.engine.audio.playTone(n,.09,"triangle",.14)}this.selected.length===this.board.sliceSize?this._attemptCarve():this._renderSubHud()}_attemptCarve(){const t=zl(this.board,this.selected);if(t.valid){const e=[...this.selected];this.selected=[],this.hintCells=[];let i=!1,n=0;const s=new P;for(const o of e){this.board.sliced[o]=!0,this.board.acid[o]&&(this.board.acid[o]=!1,n++),this.board.candles.includes(o)&&(i=!0);const l=this.tileMeshes[o];s.add(l.position),this.engine.spawnBurst(l.position.clone().add(new P(0,.6,0)),{color:i?y.acidLime:y.gold,secondaryColor:y.magenta,count:14,speed:7.5}),l.visible=!1}if(s.divideScalar(e.length),i){const{rows:o,cols:l}=this.board;for(const c of e){const h=Math.floor(c/l),d=c%l;for(let u=-1;u<=1;u++)for(let p=-1;p<=1;p++){const g=h+u,v=d+p;if(g>=0&&g<o&&v>=0&&v<l){const m=g*l+v;this.board.acid[m]&&(this.board.acid[m]=!1,n++)}}}}this.board.slicesCleared++;const r=this.engine.state.addScore(420+n*120,2,22);if(this.wingScore+=r,this.timeLeft+=4,this.engine.audio.playSfx("slash",{volume:.72,rate:1.1}),this.engine.audio.playComboChime(this.engine.state.data.combo),this.engine.addShake(.24),this.engine.addHitStop(.035),this.engine.flashScreen(i?"rgba(57, 255, 20, 0.34)":"rgba(255, 215, 0, 0.34)",200),this.engine.spawnFloatingText(i?`PURIFIED SLICE! +${r} · +4s`:`SLICE CARVED! +${r} · +4s`,s,i?"#39FF14":"#FFD700","lg"),this.statusMsg=`CLEAN CUT! ${this.board.slicesCleared}/${this.board.sliceCount} slices served!`,this.engine.state.data.combo>=4&&this.engine.host.taunt("combo",{cooldown:5,mood:"combo"}),this.board.slicesCleared>=this.board.sliceCount)if(this.phase===1){this.timeLeft+=Math.round(38*this.diff.timeMult),this.engine.audio.playSfx("burst",{volume:.85}),this.engine.spawnFloatingText("PHASE II: ACID FROSTING!",null,"#FF0099","lg"),this.engine.host.say(this.wing.phase2Line,{mood:"danger",duration:4.8}),this._startPhase(2);return}else{this.finished=!0;const o=Math.round(this.timeLeft*25);this.wingScore+=this.engine.state.addScore(1100+o,3,40),this.engine.audio.playSfx("portal",{volume:.95}),this.engine.host.say(this.wing.clearLine,{mood:"clear",duration:4}),this.onWin&&this.onWin({wingScore:this.wingScore});return}else if(!qo(this.board)){this.statusMsg="DEAD-END CUT! Cake reforming fresh — keep your slices tight!",this.engine.audio.playErrorBuzz(),this.engine.spawnFloatingText("DEAD-END — REBAKING CAKE!",null,"#FF0099","md"),this._startPhase(this.phase);return}}else this.statusMsg=t.reason,this.selected=[],this.engine.state.breakCombo(8),this.engine.audio.playErrorBuzz(),this.engine.addShake(.28),this.engine.flashScreen("rgba(255, 17, 51, 0.34)",180),this.engine.spawnFloatingText(t.reason,null,"#FF1133","sm"),this.engine.host.taunt("mistake",{cooldown:4.5,mood:"taunt"});this._renderSubHud()}triggerHint(){const t=qo(this.board);if(!t){this._startPhase(this.phase);return}this.hintCells=t,this.hintTimer=4.2,this.selected=[],this.engine.state.breakCombo(0),this.engine.audio.playSfx("chime",{volume:.65,rate:.8}),this.statusMsg="EYE VISION: Highlighted one balanced contiguous slice in cyan!",this._renderSubHud()}triggerPurifyOverdrive(){if(!this.engine.state.consumeOverdrive(50))return;let t=0;for(let e=0;e<this.board.acid.length;e++)this.board.acid[e]&&(this.board.acid[e]=!1,t++);this.timeLeft+=8,this.engine.audio.playSfx("burst",{volume:.85,rate:1.2}),this.engine.flashScreen("rgba(57, 255, 20, 0.45)",250),this.engine.spawnFloatingText(`OVERDRIVE PURIFY! ${t} ACID +8s`,null,"#39FF14","lg"),this._renderSubHud()}_hitTile(t){this.engine.raycaster.setFromCamera(t,this.engine.camera);const e=this.tileMeshes.filter(n=>n.visible),i=this.engine.raycaster.intersectObjects(e,!1);return i.length?i[0].object.userData.idx:-1}onPointerDown(t,e){if(this.finished)return;this.isDragging=!0;const i=this._hitTile(e);i!==-1&&this._toggleTile(i,!1)}onPointerMove(t,e){if(this.finished)return;const i=this._hitTile(e);this.engine.canvas.style.cursor=i!==-1?"pointer":"default",this.isDragging&&i!==-1&&!this.selected.includes(i)&&this._toggleTile(i,!0)}onPointerUp(){this.isDragging=!1}onKeyDown(t){t.code==="KeyC"||t.code==="Backspace"?(this.selected=[],this._renderSubHud()):t.code==="KeyH"?this.triggerHint():t.code==="KeyR"?this._startPhase(this.phase):t.code==="KeyE"&&this.triggerPurifyOverdrive()}_renderSubHud(){var n,s,r;if(!this.hudEl||!this.board)return;const t=this.board.quota,e={skull:0,crown:0,grave:0};for(const o of this.selected)e[this.board.symbols[o]]++;const i=this.engine.state.data.overdrive>=50;this.hudEl.innerHTML=`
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
    `,(n=document.getElementById("btn-cake-hint"))==null||n.addEventListener("click",()=>this.triggerHint()),(s=document.getElementById("btn-cake-od"))==null||s.addEventListener("click",()=>this.triggerPurifyOverdrive()),(r=document.getElementById("btn-cake-reset"))==null||r.addEventListener("click",()=>this._startPhase(this.phase))}update(t,e){if(!this.finished){this.timeLeft=Math.max(0,this.timeLeft-t),this.hintTimer=Math.max(0,this.hintTimer-t),this.hintTimer<=0&&(this.hintCells=[]);for(const i of this.shaders)i.uniforms.uTime&&(i.uniforms.uTime.value=e);if(this.watchEye&&(this.watchEye.userData.eyeMat.uniforms.uLook.value.set(this.engine.pointer.x,this.engine.pointer.y),this.watchEye.userData.eyeMat.uniforms.uRage.value=this.phase===2?.55:.1),this.phase===2&&(this.acidTimer-=t,this.acidTimer<=0)){this.acidTimer=4.6*this.diff.hazardRate;const i=[];for(let n=0;n<this.board.symbols.length;n++)!this.board.sliced[n]&&!this.board.acid[n]&&i.push(n);if(i.length){const n=i[Math.floor(Math.random()*i.length)];this.board.acid[n]=!0,this.engine.audio.playTone(150,.18,"sawtooth",.14),this.engine.spawnBurst(this.tileMeshes[n].position.clone().add(new P(0,.5,0)),{color:y.magenta,secondaryColor:y.acidLime,count:10,speed:4});const s=this.board.acid.filter(Boolean).length;s>=5&&(this.timeLeft=Math.max(1,this.timeLeft-2.5),this.statusMsg=`ACID SURGE! Slice magenta tiles or golden candles (${s} corrupted)!`)}}for(let i=0;i<this.tileMeshes.length;i++){const n=this.tileMeshes[i];if(!n.visible)continue;const s=this.selected.includes(i),r=this.hintCells.includes(i),o=this.board.acid[i],l=n.userData.baseY+(s?.42:r?.22+Math.sin(e*9)*.08:0);n.position.y+=(l-n.position.y)*Math.min(1,t*14),s?(n.userData.ring.material.color.setHex(y.gold),n.userData.ring.material.opacity=.95,n.userData.topMat.color.setHex(16777215)):r?(n.userData.ring.material.color.setHex(y.cyan),n.userData.ring.material.opacity=.65+Math.sin(e*10)*.35,n.userData.topMat.color.setHex(14221311)):o?(n.userData.ring.material.color.setHex(y.magenta),n.userData.ring.material.opacity=.55+Math.sin(e*12+i)*.4,n.userData.topMat.color.setHex(16733644)):(n.userData.ring.material.opacity=0,n.userData.topMat.color.setHex(16777215))}if(Math.floor(e*10)!==this._lastTick){this._lastTick=Math.floor(e*10);const i=document.getElementById("cake-clock");i&&(i.textContent=`${this.timeLeft.toFixed(1)}s`,i.className=`v ${this.timeLeft<15?"text-crimson":"text-gold"}`)}this.timeLeft<=0&&(this.finished=!0,this.engine.audio.playErrorBuzz(),this.onFail&&this.onFail({reason:"The Banquet clock struck midnight!"}))}}dispose(){this.engine.canvas.style.cursor="default";for(const t of Object.values(this.iconTex))t.dispose();this.hudEl&&(this.hudEl.innerHTML="")}}class jm{constructor(t,e,{bonusSeconds:i=0,onWin:n,onFail:s}={}){this.engine=t,this.wing=e,this.bonusSeconds=i,this.onWin=n,this.onFail=s,this.diff=t.state.getDifficulty(),this.phase=1,this.wingScore=0,this.board=null,this.turn="player",this.selectedFrom=-1,this.validMoves=[],this.solarArmed=!1,this.turnMax=8.5,this.turnClock=8.5+Math.min(6,i*.5),this.totalClock=Math.round(95*this.diff.timeMult)+i,this.aiDelay=0,this.finished=!1,this.statusMsg="Select a CYAN orb: green = CLONE (+1), gold = LEAP (jump 2)!",this.cellMeshes=[],this.pieceMeshes=[],this.gears=[],this.shaders=[],this.boardGroup=null,this.hudEl=document.getElementById("mode-subhud")}init(t){this.root=t,this.engine.scene.background=new Mt(y.obsidian),this.engine.scene.fog=new Ye(1049126,.024),this.engine.baseFov=54,t.add(new fi(y.ultraviolet,.65));const e=new te(y.cyan,65,42,1.3);e.position.set(0,11,5);const i=new te(y.acidLime,48,38,1.4);i.position.set(-10,6,0);const n=new te(y.magenta,48,38,1.4);n.position.set(10,6,0),t.add(e,i,n);const s=pi({tileScale:.4,accentA:y.acidLime,accentB:y.ultraviolet});this.shaders.push(s);const r=new B(new ye(46,46),s);r.rotation.x=-Math.PI/2,r.position.y=-2.4,t.add(r);const o=this.engine.buildMuralBackdrop(this.wing.mural,26,14.2,y.acidLime);o.position.set(0,5.2,-12.2),t.add(o);const l=new zt({color:y.gold,emissive:y.moltenGold,emissiveIntensity:.45,metalness:.96,roughness:.14}),c=new B(new Zt(6.2,.22,12,64),l);c.rotation.x=Math.PI/2,c.position.y=-.15,t.add(c),this.gears.push({mesh:c,speed:.22});const h=new B(new Zt(2.6,.18,8,16),l);h.position.set(-7.6,2.2,-3.5);const d=h.clone();d.position.x=7.6,t.add(h,d),this.gears.push({mesh:h,speed:.9},{mesh:d,speed:-.9}),this.boardGroup=new Jt,t.add(this.boardGroup),this.playerMat=new zt({color:y.cyan,emissive:y.cyan,emissiveIntensity:.72,metalness:.25,roughness:.12}),this.vorathMat=Xe({tint:y.magenta,intensity:1.75,speed:2.6}),this.shaders.push(this.vorathMat),this.sporeMat=new ht({color:y.acidLime}),this.wallMat=new zt({color:y.plumVoid,emissive:y.ultraviolet,emissiveIntensity:.55,metalness:.9,roughness:.18}),this._startPhase(1),this.engine.audio.playMusic("puzzle"),this.engine.host.say(this.wing.introLine,{mood:"intro",duration:5})}_startPhase(t){this.phase=t,this.board=Om(t),this.turn="player",this.selectedFrom=-1,this.validMoves=[],this.solarArmed=!1,this.turnMax=(t===1?8.5:7)*this.diff.timeMult,this.turnClock=this.turnMax,this._rebuildGrid(),this._syncPieces(),this.statusMsg=t===1?"PHASE I (5×5): Claim ≥ 60% of the slide or win by count! Detonate LIME spores!":"PHASE II (7×7): Mutation Lab! Avoid obsidian walls & chain 3 LIME spore blasts!",this._renderSubHud()}_cellWorld(t){const{size:e}=this.board,i=e===5?1.56:1.22,n=(e-1)*i/2,s=Math.floor(t/e),r=t%e;return new P(r*i-n,.12,s*i-n+.3)}_rebuildGrid(){for(;this.boardGroup.children.length;)this.boardGroup.remove(this.boardGroup.children[0]);this.cellMeshes=[],this.pieceMeshes=[];const{size:t}=this.board,e=t===5?1.56:1.22,i=e*.88,n=t*e+.9,s=new B(new At(n,.36,n),new zt({color:y.indigoVoid,emissive:y.ultraviolet,emissiveIntensity:.3,metalness:.85,roughness:.16}));s.position.set(0,-.22,.3),this.boardGroup.add(s);for(let r=0;r<t*t;r++){const o=this._cellWorld(r),l=Math.floor(r/t),c=r%t,h=(l+c)%2===0?722208:1247027,d=new zt({color:h,emissive:h,emissiveIntensity:.35,metalness:.55,roughness:.25}),u=new B(new At(i,.16,i),d);u.position.set(o.x,0,o.z),u.userData={idx:r,baseColor:h,mat:d};const p=new B(new ci(i*.3,i*.45,24),new ht({color:y.emerald,side:fe,transparent:!0,opacity:0}));p.rotation.x=-Math.PI/2,p.position.y=.1,u.add(p),u.userData.hl=p,this.boardGroup.add(u),this.cellMeshes.push(u),this.pieceMeshes.push(null)}this.engine.camera.position.set(0,t===5?6.8:7.6,t===5?9.8:10.9),this.engine.camera.lookAt(0,1.15,-1.6)}_syncPieces(){const{size:t,cells:e}=this.board,i=t===5?.52:.41;for(let n=0;n<e.length;n++){const s=e[n],r=this.pieceMeshes[n];if(r&&r.userData.kind===s||(r&&(this.boardGroup.remove(r),this.pieceMeshes[n]=null),s===Tt.EMPTY))continue;const o=this._cellWorld(n);let l;if(s===Tt.PLAYER){l=new B(new Tr(i,1),this.playerMat),l.position.set(o.x,i+.08,o.z);const c=new B(new Zt(i*.72,.045,8,18),new ht({color:y.gold}));c.rotation.x=Math.PI/2,l.add(c)}else if(s===Tt.VORATH){l=new B(new ts(i*1.03,1),this.vorathMat),l.position.set(o.x,i+.08,o.z);const c=new B(new In(i*.26,8,8),new ht({color:y.magenta}));c.position.set(0,i*.75,0),l.add(c)}else if(s===Tt.SPORE){l=new B(new Te(i*.86,0),this.sporeMat),l.position.set(o.x,i+.16,o.z);const c=new B(new Zt(i*.98,.05,8,20),new ht({color:y.opticWhite}));l.add(c)}else if(s===Tt.WALL){l=new B(new At(i*2.35,i*2.1,i*2.35),this.wallMat),l.position.set(o.x,i*1.05,o.z);const c=new B(new At(i*2.4,.08,i*2.4),new ht({color:y.ultraviolet}));c.position.y=i*1.05,l.add(c)}l.userData={idx:n,kind:s,pop:1.45,baseY:l.position.y},this.boardGroup.add(l),this.pieceMeshes[n]=l}}_executePlayerMove(t){const e=this.turnClock>this.turnMax-2.8,i=Os(this.board,t,Tt.PLAYER);this.board=i.board,this.selectedFrom=-1,this.validMoves=[],this._syncPieces();const n=this._cellWorld(t.to),s=this.engine.state.addScore(140+i.converted.length*130+i.sporeBlasts.length*320+(e?110:0),i.converted.length>0||i.sporeBlasts.length>0?1:0,10+i.converted.length*5+(e?10:0));this.wingScore+=s,i.sporeBlasts.length?(this.engine.audio.playSfx("burst",{volume:.9,rate:1.15}),this.engine.addShake(.42),this.engine.addHitStop(.05),this.engine.flashScreen("rgba(57, 255, 20, 0.42)",240),this.engine.spawnBurst(n,{color:y.acidLime,secondaryColor:y.cyan,count:40,speed:12,scale:1.4}),this.engine.spawnFloatingText(`SPORE BLAST! +${s}`,n,"#39FF14","lg")):i.converted.length?(this.engine.audio.playComboChime(this.engine.state.data.combo),this.engine.spawnBurst(n,{color:y.cyan,secondaryColor:y.gold,count:16+i.converted.length*4,speed:8}),this.engine.spawnFloatingText(e?`FAST FLIP ×${i.converted.length}! +${s}`:`INFECT ×${i.converted.length}! +${s}`,n,"#00F0FF","md")):(this.engine.audio.playTone(460,.1,"triangle",.16),this.engine.spawnBurst(n,{color:y.cyan,secondaryColor:y.opticWhite,count:8,speed:4})),!this._checkEndConditions()&&(this.turn="ai_wait",this.aiDelay=.42,this.statusMsg="Vorath mutating oil-slick response...",this._renderSubHud())}_executeAiTurn(){const t=zm(this.board,this.diff.aiDepth);if(t){const e=Os(this.board,t,Tt.VORATH);this.board=e.board,this._syncPieces();const i=this._cellWorld(t.to);this.engine.audio.playSfx("impact",{volume:.42,rate:1.25}),this.engine.spawnBurst(i,{color:y.magenta,secondaryColor:y.ultraviolet,count:14,speed:6}),e.converted.length>=3&&(this.engine.addShake(.24),this.engine.flashScreen("rgba(255, 0, 153, 0.3)",180),this.engine.host.taunt("mistake",{cooldown:6,mood:"taunt"}))}if(!this._checkEndConditions()){if(Yn(this.board,Tt.PLAYER).length===0){this._checkEndConditions(!0);return}this.turn="player",this.turnClock=this.turnMax,this.statusMsg="YOUR TURN — Select a CYAN orb to clone or leap!",this._renderSubHud()}}_checkEndConditions(t=!1){const e=ur(this.board),i=e.player/Math.max(1,e.playable),n=Yn(this.board,Tt.VORATH).length,s=Yn(this.board,Tt.PLAYER).length,r=this.phase===1?.58:.54,o=e.vorath===0||e.player>=8&&i>=r,l=t||e.empty===0||n===0&&s===0||e.player===0;return o||l&&e.player>e.vorath?(this.phase===1?(this.wingScore+=this.engine.state.addScore(650,2,25),this.totalClock+=Math.round(48*this.diff.timeMult),this.engine.audio.playSfx("burst",{volume:.9}),this.engine.spawnFloatingText("SLIDE I CONQUERED! PHASE II!",null,"#39FF14","lg"),this.engine.host.say(this.wing.phase2Line,{mood:"danger",duration:4.8}),this._startPhase(2)):(this.finished=!0,this.wingScore+=this.engine.state.addScore(1250+Math.round(this.totalClock*20),3,45),this.engine.audio.playSfx("portal",{volume:.95}),this.engine.host.say(this.wing.clearLine,{mood:"clear",duration:4}),this.onWin&&this.onWin({wingScore:this.wingScore})),!0):l&&e.vorath>=e.player?(this.engine.audio.playErrorBuzz(),this.engine.state.breakCombo(15),this.engine.spawnFloatingText("OVERRUN! STERILIZING SLIDE...",null,"#FF1133","lg"),this._startPhase(this.phase),!0):(n===0&&this.turn==="ai_wait"&&(this.turn="player",this.turnClock=this.turnMax),!1)}armSolarBurst(){this.engine.state.data.overdrive<50||this.turn!=="player"||(this.solarArmed=!this.solarArmed,this.selectedFrom=-1,this.validMoves=[],this.statusMsg=this.solarArmed?"SOLAR BURST ARMED! Click ANY tile to convert a 5-tile GOLD CROSS!":"Solar Burst disarmed. Pick a CYAN orb.",this._renderSubHud())}_hitCell(t){this.engine.raycaster.setFromCamera(t,this.engine.camera);const e=[...this.cellMeshes,...this.pieceMeshes.filter(Boolean)],i=this.engine.raycaster.intersectObjects(e,!0);if(!i.length)return-1;let n=i[0].object;for(;n&&n.userData.idx===void 0;)n=n.parent;return n?n.userData.idx:-1}onPointerMove(t,e){if(this.finished)return;const i=this._hitCell(e);this.engine.canvas.style.cursor=i!==-1&&this.turn==="player"?"pointer":"default"}onPointerDown(t,e){if(this.finished||this.turn!=="player")return;const i=this._hitCell(e);if(i===-1)return;if(this.solarArmed){if(!this.engine.state.consumeOverdrive(50)){this.solarArmed=!1,this._renderSubHud();return}this.solarArmed=!1;const s=km(this.board,i,Tt.PLAYER);this.board=s.board,this._syncPieces();const r=this._cellWorld(i),o=this.engine.state.addScore(250+s.converted.length*140,2,0);this.wingScore+=o,this.engine.audio.playSfx("burst",{volume:.95,rate:1.3}),this.engine.addShake(.45),this.engine.flashScreen("rgba(255, 215, 0, 0.5)",280),this.engine.spawnBurst(r,{color:y.gold,secondaryColor:y.cyan,count:44,speed:12,scale:1.5}),this.engine.spawnFloatingText(`SOLAR BURST! +${o}`,r,"#FFD700","lg"),this._checkEndConditions()||(this.turn="ai_wait",this.aiDelay=.48),this._renderSubHud();return}if(this.board.cells[i]===Tt.PLAYER){this.selectedFrom=i,this.validMoves=Bm(this.board,i,Tt.PLAYER),this.engine.audio.playTone(520,.08,"sine",.14),this._renderSubHud();return}const n=this.validMoves.find(s=>s.to===i);n&&this._executePlayerMove(n)}onKeyDown(t){t.code==="KeyE"?this.armSolarBurst():t.code==="KeyR"&&this._startPhase(this.phase)}_renderSubHud(){var s,r;if(!this.hudEl||!this.board)return;const t=ur(this.board),e=Math.round(t.player/Math.max(1,t.playable)*100),i=this.phase===1?58:54,n=this.engine.state.data.overdrive>=50;this.hudEl.innerHTML=`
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
    `,(s=document.getElementById("btn-inf-solar"))==null||s.addEventListener("click",()=>this.armSolarBurst()),(r=document.getElementById("btn-inf-reset"))==null||r.addEventListener("click",()=>this._startPhase(this.phase))}update(t,e){if(this.finished)return;this.totalClock=Math.max(0,this.totalClock-t);for(const n of this.shaders)n.uniforms.uTime&&(n.uniforms.uTime.value=e);for(const n of this.gears)n.mesh.rotation.z+=n.speed*t;this.turn==="player"?(this.turnClock-=t,this.turnClock<=0&&(this.engine.state.breakCombo(10),this.engine.audio.playErrorBuzz(),this.engine.spawnFloatingText("TOO SLOW! VORATH STRIKES!",null,"#FF0099","md"),this.selectedFrom=-1,this.validMoves=[],this.turn="ai_wait",this.aiDelay=.25)):this.turn==="ai_wait"&&(this.aiDelay-=t,this.aiDelay<=0&&this._executeAiTurn());const i=new Map(this.validMoves.map(n=>[n.to,n]));for(let n=0;n<this.cellMeshes.length;n++){const r=this.cellMeshes[n].userData.hl;if(this.solarArmed&&this.board.cells[n]!==Tt.WALL)r.material.color.setHex(y.gold),r.material.opacity=.42+Math.sin(e*10+n)*.2;else if(n===this.selectedFrom)r.material.color.setHex(y.opticWhite),r.material.opacity=.95;else if(i.has(n)){const o=i.get(n);r.material.color.setHex(o.hitsSpore?y.acidLime:o.isJump?y.gold:y.emerald),r.material.opacity=.72+Math.sin(e*8)*.25}else r.material.opacity=0}for(let n=0;n<this.pieceMeshes.length;n++){const s=this.pieceMeshes[n];if(!s)continue;s.userData.pop>1&&(s.userData.pop=Math.max(1,s.userData.pop-t*3.8));const r=s.userData.pop*(n===this.selectedFrom?1.18+Math.sin(e*10)*.06:1);s.scale.setScalar(r),s.userData.kind===Tt.SPORE?(s.rotation.y=e*3.2,s.rotation.x=e*1.9):s.userData.kind!==Tt.WALL&&(s.rotation.y=e*1.1+n*.3,s.position.y=s.userData.baseY+Math.sin(e*3.2+n)*.04)}if(Math.floor(e*10)!==this._lastTick){this._lastTick=Math.floor(e*10);const n=document.getElementById("inf-turn-clock"),s=document.getElementById("inf-total-clock");n&&(n.textContent=`${this.turnClock.toFixed(1)}s`,n.className=`v ${this.turnClock<2.5?"text-crimson":"text-lime"}`),s&&(s.textContent=`${this.totalClock.toFixed(0)}s`)}this.totalClock<=0&&(this.finished=!0,this.onFail&&this.onFail({reason:"The specimen dome collapsed!"}))}dispose(){this.engine.canvas.style.cursor="default",this.hudEl&&(this.hudEl.innerHTML="")}}class Zm{constructor(t,e,{bonusSeconds:i=0,onWin:n,onFail:s}={}){this.engine=t,this.wing=e,this.bonusSeconds=i,this.onWin=n,this.onFail=s,this.diff=t.state.getDifficulty(),this.phase=1,this.wingScore=0,this.timeLeft=Math.round(78*this.diff.timeMult)+i,this.puzzle=null,this.queens=[],this.blocked=new Set,this.fallingShards=[],this.shardTimer=5.2,this.hintIdx=-1,this.hintTimer=0,this.finished=!1,this.statusMsg="Crown 5 Queens with zero crossing lasers! Smash falling purple shards!",this.tileMeshes=[],this.laserGroup=null,this.boardGroup=null,this.gears=[],this.shaders=[],this.hudEl=document.getElementById("mode-subhud")}init(t){this.root=t,this.engine.scene.background=new Mt(y.obsidian),this.engine.scene.fog=new Ye(202777,.022),this.engine.baseFov=54,t.add(new fi(y.emerald,.55));const e=new te(y.gold,70,44,1.3);e.position.set(0,11,6);const i=new te(y.cobalt,50,38,1.3);i.position.set(-10,7,1);const n=new te(y.emerald,50,38,1.3);n.position.set(10,7,1),t.add(e,i,n);const s=pi({tileScale:.38,accentA:y.emerald,accentB:y.cobalt});this.shaders.push(s);const r=new B(new ye(46,46),s);r.rotation.x=-Math.PI/2,r.position.y=-2.4,t.add(r);const o=this.engine.buildMuralBackdrop(this.wing.mural,26,14.4,y.emerald);o.position.set(0,5.2,-12.4),t.add(o);const l=new zt({color:y.gold,emissive:y.moltenGold,emissiveIntensity:.45,metalness:.96,roughness:.14}),c=[{pos:[-7.4,3.6,-5],r:2.8,spd:.45},{pos:[7.4,3.6,-5],r:2.8,spd:-.45},{pos:[0,-.35,.25],r:5.8,spd:.16,flat:!0}];for(const h of c){const d=new Jt,u=new B(new Zt(h.r,.18,8,28),l);d.add(u);for(let p=0;p<12;p++){const g=p/12*Math.PI*2,v=new B(new At(.32,.55,.24),l);v.position.set(Math.cos(g)*(h.r+.26),Math.sin(g)*(h.r+.26),0),v.rotation.z=g-Math.PI/2,d.add(v)}d.position.set(...h.pos),h.flat&&(d.rotation.x=Math.PI/2),t.add(d),this.gears.push({mesh:d,speed:h.spd,flat:!!h.flat})}this.boardGroup=new Jt,this.laserGroup=new Jt,t.add(this.boardGroup,this.laserGroup),this._startPhase(1),this.engine.audio.playMusic("puzzle"),this.engine.host.say(this.wing.introLine,{mood:"intro",duration:5})}_buildQueenMesh(t=!1){const e=new Jt,i=t?new zt({color:y.emerald,emissive:y.emerald,emissiveIntensity:.65,metalness:.78,roughness:.14}):new zt({color:y.gold,emissive:y.moltenGold,emissiveIntensity:.55,metalness:.96,roughness:.12}),n=new B(new le(.36,.48,.24,16),i);n.position.y=.12;const s=new B(new le(.18,.34,.98,12),i);s.position.y=.72;const r=new B(new Zt(.28,.06,8,18),i);r.rotation.x=Math.PI/2,r.position.y=1.2;const o=new B(new le(.35,.2,.34,8),i);o.position.y=1.42;const l=new B(new Te(.16,0),new ht({color:t?y.opticWhite:y.cyan}));return l.position.y=1.78,e.add(n,s,r,o,l),e.userData={mat:i,orb:l},e}_cellWorld(t,e){const i=this.puzzle.n,n=i===5?1.56:1.34,s=(i-1)*n/2;return new P(e*n-s,.12,t*n-s+.3)}_startPhase(t){for(this.phase=t,this.puzzle=Hm(t,Date.now()+t*313),this.queens=[],this.blocked.clear(),this.fallingShards=[],this.hintIdx=-1,this.hintTimer=0,this.shardTimer=(t===1?5.6:4.2)*this.diff.hazardRate;this.boardGroup.children.length;)this.boardGroup.remove(this.boardGroup.children[0]);for(;this.laserGroup.children.length;)this.laserGroup.remove(this.laserGroup.children[0]);this.tileMeshes=[];const e=this.puzzle.n,i=e===5?1.56:1.34,n=e*i+.85,s=new B(new At(n,.34,n),new zt({color:y.gold,emissive:y.moltenGold,emissiveIntensity:.35,metalness:.96,roughness:.16}));s.position.set(0,-.2,.3),this.boardGroup.add(s);for(let r=0;r<e;r++)for(let o=0;o<e;o++){const l=r*e+o,c=this._cellWorld(r,o),h=(r+o)%2===0,d=h?337978:656415,u=new zt({color:d,emissive:h?19034:1573944,emissiveIntensity:.42,metalness:.65,roughness:.18}),p=new B(new At(i*.94,.16,i*.94),u);p.position.set(c.x,0,c.z),p.userData={idx:l,r,c:o,mat:u,baseHex:d};const g=new B(new ci(i*.28,i*.42,4),new ht({color:y.cyan,side:fe,transparent:!0,opacity:0}));g.rotation.x=-Math.PI/2,g.rotation.z=Math.PI/4,g.position.y=.1,p.add(g),p.userData.ring=g,this.boardGroup.add(p),this.tileMeshes.push(p)}for(const[r,o]of this.puzzle.locked){const l=this._buildQueenMesh(!0),c=this._cellWorld(r,o);l.position.set(c.x,.08,c.z),l.userData.r=r,l.userData.c=o,this.boardGroup.add(l),this.queens.push({r,c:o,locked:!0,mesh:l})}this.engine.camera.position.set(0,e===5?6.7:7.4,e===5?9.8:10.8),this.engine.camera.lookAt(0,1.2,-1.6),this._rebuildLasers(),this.statusMsg=`PHASE ${t}/2 (${e}×${e}): Place ${e} Queens with ZERO crimson laser conflicts!`,this._renderSubHud()}_rebuildLasers(){for(;this.laserGroup.children.length;)this.laserGroup.remove(this.laserGroup.children[0]);const t=this.queens.map(n=>[n.r,n.c]),e=$o(t),i=new Set;for(const[n,s]of e){i.add(n),i.add(s);const r=this._cellWorld(this.queens[n].r,this.queens[n].c).add(new P(0,1.05,0)),l=this._cellWorld(this.queens[s].r,this.queens[s].c).add(new P(0,1.05,0)).clone().sub(r),c=l.length(),h=new B(new le(.065,.065,c,8),new ht({color:y.crimson}));h.position.copy(r).addScaledVector(l,.5),h.quaternion.setFromUnitVectors(new P(0,1,0),l.normalize()),this.laserGroup.add(h)}return this.queens.forEach((n,s)=>{if(n.locked)return;const r=i.has(s);n.mesh.userData.mat.emissive.setHex(r?y.crimson:y.moltenGold),n.mesh.userData.mat.emissiveIntensity=r?1.1:.52,n.mesh.userData.orb.material.color.setHex(r?y.crimson:y.cyan)}),e.length}_spawnFallingShard(){const t=this.puzzle.n,e=new Set(this.queens.map(u=>u.r*t+u.c));for(const u of this.fallingShards)e.add(u.idx);const i=new Set(this.puzzle.solution.map(([u,p])=>u*t+p)),n=[];for(let u=0;u<t*t;u++)!e.has(u)&&!this.blocked.has(u)&&!i.has(u)&&n.push(u);if(!n.length)return;const s=n[Math.floor(Math.random()*n.length)],r=Math.floor(s/t),o=s%t,l=this._cellWorld(r,o),c=Xe({tint:y.magenta,intensity:1.8});this.shaders.push(c);const h=new B(new Te(.46,0),c);h.scale.set(.85,1.8,.85),h.position.set(l.x,8.2,l.z),h.userData={isShard:!0,shardIdx:s};const d=new B(new ci(.28,.56,18),new ht({color:y.magenta,side:fe}));d.rotation.x=-Math.PI/2,d.position.set(l.x,.14,l.z),this.boardGroup.add(h,d),this.fallingShards.push({idx:s,r,c:o,mesh:h,reticle:d,y:8.2,landed:!1}),this.engine.audio.playTone(210,.16,"sawtooth",.11)}_smashShard(t){this.boardGroup.remove(t.mesh,t.reticle),this.blocked.delete(t.idx),this.fallingShards=this.fallingShards.filter(i=>i!==t);const e=this.engine.state.addScore(210,1,14);this.wingScore+=e,this.engine.audio.playSfx("slash",{volume:.72,rate:1.2}),this.engine.spawnBurst(t.mesh.position.clone(),{color:y.magenta,secondaryColor:y.cyan,count:22,speed:9}),this.engine.addShake(.2),this.engine.spawnFloatingText(`SHARD SMASH +${e}`,t.mesh.position,"#00F0FF","md"),this._renderSubHud()}triggerHint(){const t=this.puzzle.n,e=this.queens.filter(r=>r.locked).map(r=>[r.r,r.c]),i=Hl(t,e,this.blocked)||this.puzzle.solution,n=new Set(this.queens.map(r=>r.r*t+r.c)),s=i.find(([r,o])=>!n.has(r*t+o));s&&(this.hintIdx=s[0]*t+s[1],this.hintTimer=4.5,this.engine.state.breakCombo(0),this.engine.audio.playSfx("chime",{volume:.6}),this.statusMsg=`EYE VISION: Highlighted safe Queen square (${s[0]+1}, ${s[1]+1})!`),this._renderSubHud()}triggerShatterAllOverdrive(){if(!this.engine.state.consumeOverdrive(50))return;const t=this.fallingShards.length;for(const e of[...this.fallingShards])this.boardGroup.remove(e.mesh,e.reticle),this.blocked.delete(e.idx),this.engine.spawnBurst(e.mesh.position.clone(),{color:y.gold,secondaryColor:y.cyan,count:16,speed:8});this.fallingShards=[],this.timeLeft+=8,this.engine.audio.playSfx("burst",{volume:.85}),this.engine.flashScreen("rgba(0, 255, 136, 0.4)",220),this.engine.spawnFloatingText(`CLOCKWORK PURGE! ${t} SHARDS +8s`,null,"#00FF88","lg"),this._renderSubHud()}onPointerMove(t,e){if(this.finished)return;this.engine.raycaster.setFromCamera(e,this.engine.camera);const i=this.fallingShards.map(s=>s.mesh),n=this.engine.raycaster.intersectObjects([...i,...this.tileMeshes],!1);this.engine.canvas.style.cursor=n.length?"pointer":"default"}onPointerDown(t,e){if(this.finished)return;this.engine.raycaster.setFromCamera(e,this.engine.camera);const i=this.engine.raycaster.intersectObjects(this.fallingShards.map(g=>g.mesh),!1);if(i.length){const g=this.fallingShards.find(v=>v.mesh===i[0].object);if(g){this._smashShard(g);return}}const n=this.engine.raycaster.intersectObjects(this.queens.map(g=>g.mesh),!0);let s=-1,r=-1;if(n.length){let g=n[0].object;for(;g&&g.userData.r===void 0;)g=g.parent;g&&(s=g.userData.r,r=g.userData.c)}else{const g=this.engine.raycaster.intersectObjects(this.tileMeshes,!1);g.length&&(s=g[0].object.userData.r,r=g[0].object.userData.c)}if(s===-1)return;const o=this.puzzle.n,l=s*o+r,c=this.fallingShards.find(g=>g.idx===l&&g.landed);if(c){this._smashShard(c);return}const h=this.queens.findIndex(g=>g.r===s&&g.c===r);if(h!==-1){if(this.queens[h].locked){this.statusMsg="That Emerald Relic Queen is locked into the clockwork!",this.engine.audio.playTone(240,.08,"triangle",.14),this._renderSubHud();return}this.boardGroup.remove(this.queens[h].mesh),this.queens.splice(h,1),this.engine.audio.playTone(320,.08,"triangle",.14),this._rebuildLasers(),this._renderSubHud();return}if(this.queens.length>=o){this.statusMsg=`Max ${o} Queens placed — click an existing gold Queen to move it!`,this._renderSubHud();return}const d=this._buildQueenMesh(!1),u=this._cellWorld(s,r);d.position.set(u.x,.08,u.z),d.userData.r=s,d.userData.c=r,this.boardGroup.add(d),this.queens.push({r:s,c:r,locked:!1,mesh:d}),this.hintIdx===l&&(this.hintIdx=-1);const p=this._rebuildLasers();if(p===0){const g=this.engine.state.addScore(180,1,12);if(this.wingScore+=g,this.engine.audio.playComboChime(this.engine.state.data.combo),this.engine.spawnBurst(u.clone().add(new P(0,1.1,0)),{color:y.gold,secondaryColor:y.emerald,count:14,speed:6}),this.statusMsg=`SAFE CROWN! ${this.queens.length}/${o} Queens aligned.`,this.queens.length===o)if(this.phase===1){this.wingScore+=this.engine.state.addScore(750,2,28),this.timeLeft+=Math.round(45*this.diff.timeMult),this.engine.audio.playSfx("burst",{volume:.9}),this.engine.flashScreen("rgba(0, 255, 136, 0.45)",280),this.engine.spawnFloatingText("PHASE I CHECKMATE! 6×6 NEXT!",null,"#00FF88","lg"),this.engine.host.say(this.wing.phase2Line,{mood:"danger",duration:4.8}),this._startPhase(2);return}else{this.finished=!0,this.wingScore+=this.engine.state.addScore(1350+Math.round(this.timeLeft*25),3,45),this.engine.audio.playSfx("portal",{volume:.95}),this.engine.flashScreen("rgba(255, 215, 0, 0.55)",360),this.engine.host.say(this.wing.clearLine,{mood:"clear",duration:4}),this.onWin&&this.onWin({wingScore:this.wingScore});return}}else this.engine.state.breakCombo(6),this.engine.audio.playErrorBuzz(),this.engine.addShake(.2),this.statusMsg=`CONFLICT! ${p} crimson laser crossing(s) — relocate a Queen!`,this.engine.host.taunt("mistake",{cooldown:5.5,mood:"taunt"});this._renderSubHud()}onKeyDown(t){t.code==="KeyH"?this.triggerHint():t.code==="KeyE"?this.triggerShatterAllOverdrive():t.code==="KeyR"&&this._startPhase(this.phase)}_renderSubHud(){var n,s,r;if(!this.hudEl||!this.puzzle)return;const t=this.puzzle.n,e=$o(this.queens.map(o=>[o.r,o.c])).length,i=this.engine.state.data.overdrive>=50;this.hudEl.innerHTML=`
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
    `,(n=document.getElementById("btn-q-hint"))==null||n.addEventListener("click",()=>this.triggerHint()),(s=document.getElementById("btn-q-od"))==null||s.addEventListener("click",()=>this.triggerShatterAllOverdrive()),(r=document.getElementById("btn-q-reset"))==null||r.addEventListener("click",()=>this._startPhase(this.phase))}update(t,e){if(!this.finished){this.timeLeft=Math.max(0,this.timeLeft-t),this.hintTimer=Math.max(0,this.hintTimer-t),this.hintTimer<=0&&(this.hintIdx=-1);for(const i of this.shaders)i.uniforms.uTime&&(i.uniforms.uTime.value=e);for(const i of this.gears)i.flat,i.mesh.rotation.z+=i.speed*t;this.shardTimer-=t,this.shardTimer<=0&&this.fallingShards.length<(this.phase===1?3:4)&&(this._spawnFallingShard(),this.shardTimer=(this.phase===1?6.8:4.8)*this.diff.hazardRate);for(const i of this.fallingShards)if(i.mesh.rotation.y=e*3.8,i.landed)i.reticle.rotation.z=e*3;else{i.y-=(this.phase===1?1.85:2.55)*t,i.y<=.85&&(i.y=.85,i.landed=!0,this.blocked.add(i.idx),this.engine.audio.playSfx("impact",{volume:.45,rate:1.1}),this.engine.addShake(.18),this.engine.spawnBurst(i.mesh.position.clone(),{color:y.magenta,secondaryColor:y.gold,count:12,speed:5})),i.mesh.position.y=i.y;const n=.7+Math.sin(e*14)*.25;i.reticle.scale.setScalar(n)}for(const i of this.queens)i.mesh.userData.orb.rotation.y=e*2.8;for(let i=0;i<this.tileMeshes.length;i++){const n=this.tileMeshes[i].userData.ring;i===this.hintIdx?(n.material.color.setHex(y.cyan),n.material.opacity=.65+Math.sin(e*10)*.35):n.material.opacity=0}if(Math.floor(e*10)!==this._lastTick){this._lastTick=Math.floor(e*10);const i=document.getElementById("q-clock"),n=document.getElementById("q-shards");i&&(i.textContent=`${this.timeLeft.toFixed(1)}s`,i.className=`v ${this.timeLeft<15?"text-crimson":"text-gold"}`),n&&(n.textContent=`${this.fallingShards.length}`)}this.timeLeft<=0&&(this.finished=!0,this.onFail&&this.onFail({reason:"The Study clockwork jammed!"}))}}dispose(){this.engine.canvas.style.cursor="default",this.hudEl&&(this.hudEl.innerHTML="")}}const Jm=["KeyA","KeyS","KeyD","KeyF","KeyG","KeyH","KeyJ","KeyK"],Qm=["Digit1","Digit2","Digit3","Digit4","Digit5","Digit6","Digit7","Digit8"];class tg{constructor(t,e,{bonusSeconds:i=0,onWin:n,onFail:s}={}){this.engine=t,this.wing=e,this.bonusSeconds=i,this.onWin=n,this.onFail=s,this.diff=t.state.getDifficulty(),this.phase=1,this.wingScore=0,this.timeLeft=Math.round(85*this.diff.timeMult)+i,this.rounds=Gm(Date.now()),this.roundIdx=0,this.demoPlaying=!1,this.demoStep=0,this.demoTimer=0,this.inputIdx=0,this.duelChart=[],this.duelTime=0,this.duelHits=0,this.duelRequired=10,this.duelMeshes=new Map,this.strikeZ=1.65,this.spawnY=10.6,this.hitY=1.15,this.fallDuration=2.05,this.keyMeshes=[],this.pipeBeams=[],this.keyPressAnim=new Float32Array(8),this.shaders=[],this.finished=!1,this.statusMsg="Listen to Vorath’s haunted hymn...",this.hudEl=document.getElementById("mode-subhud")}init(t){this.root=t,this.engine.scene.background=new Mt(y.obsidian),this.engine.scene.fog=new Ye(263972,.02),this.engine.baseFov=58,t.add(new fi(y.cobalt,.65));const e=new te(y.gold,70,48,1.3);e.position.set(0,10,7);const i=new te(y.magenta,55,42,1.3);i.position.set(-10,7,1);const n=new te(y.cyan,55,42,1.3);n.position.set(10,7,1),t.add(e,i,n);const s=pi({tileScale:.4,accentA:y.cobalt,accentB:y.magenta});this.shaders.push(s);const r=new B(new ye(50,50),s);r.rotation.x=-Math.PI/2,r.position.y=-1.6,t.add(r);const o=this.engine.buildMuralBackdrop(this.wing.mural,28,15.6,y.cobalt);o.position.set(0,6.2,-11.5),t.add(o);const l=new zt({color:y.gold,emissive:y.moltenGold,emissiveIntensity:.45,metalness:.96,roughness:.14}),c=Xe({tint:y.cobalt,intensity:1.4});this.shaders.push(c);const h=new B(new At(11.6,1.4,3.4),c);h.position.set(0,-.35,2);const d=new B(new At(11.9,.18,3.6),l);d.position.set(0,.36,2),t.add(h,d),this.strikeLine=new B(new At(11.2,.12,.25),new ht({color:y.gold,transparent:!0,opacity:.25})),this.strikeLine.position.set(0,this.hitY,.35),t.add(this.strikeLine);const u=1.32,p=7*u/2;this.keyMeshes=[],this.pipeBeams=[];for(let g=0;g<8;g++){const v=Vn[g],m=g*u-p,f=8.4+Math.abs(g-3.5)*1.15,S=new B(new le(.32,.26,f,14),g%2===0?l:c);S.position.set(m,f/2+.3,-1.35),t.add(S);const b=new B(new Zt(.36,.06,8,18),new ht({color:v.color}));b.rotation.x=Math.PI/2,b.position.set(m,1.5,-1.35),t.add(b);const _=kl(v.color,.06);this.pipeBeams.push(_);const C=new B(new ye(1.18,14),_);C.position.set(m,6.8,-.3),t.add(C);const R=new zt({color:y.indigoVoid,emissive:v.color,emissiveIntensity:.55,metalness:.35,roughness:.15}),A=new B(new At(1.1,.5,2.55),R);A.position.set(m,.65,2.15),A.userData={lane:g,mat:R,baseY:.65,spec:v};const L=new B(new At(.92,.08,2.25),new ht({color:v.color}));L.position.y=.27,A.add(L),t.add(A),this.keyMeshes.push(A)}this.noteGroup=new Jt,t.add(this.noteGroup),this.engine.camera.position.set(0,4.9,9.8),this.engine.camera.lookAt(0,3.2,-2.5),this.engine.audio.playMusic("foyer"),this.engine.host.say(this.wing.introLine,{mood:"intro",duration:4.8}),this._startEchoDemo(),this._renderSubHud()}_pulsePipe(t,e=.55,i=.85,n=!0){const s=Vn[t];this.keyPressAnim[t]=1,n&&this.engine.audio.playOrganNote(s.freq,e,i);const r=this.keyMeshes[t];this.engine.spawnBurst(new P(r.position.x,1.3,1.2),{color:s.color,secondaryColor:y.gold,count:9,speed:5.5,gravity:-2,life:.45})}_startEchoDemo(){this.demoPlaying=!0,this.demoStep=0,this.demoTimer=.65,this.inputIdx=0,this.statusMsg=`ECHO ROUND ${this.roundIdx+1}/3: Watch & listen to Vorath’s pipes...`,this._renderSubHud()}_startPhase2Duel(){for(this.phase=2,this.demoPlaying=!1,this.duelChart=Vm(this.engine.state.data.difficulty,Date.now()),this.duelRequired=Math.max(8,Math.floor(this.duelChart.filter(i=>!i.isHazard).length*.58)),this.duelTime=0,this.duelHits=0,this.fallDuration=this.engine.state.data.difficulty==="nightmare"?1.55:2,this.strikeLine.material.opacity=.92,this.timeLeft=Math.max(this.timeLeft,36);this.noteGroup.children.length;)this.noteGroup.remove(this.noteGroup.children[0]);this.duelMeshes.clear();const t=1.32,e=7*t/2;for(const i of this.duelChart){const n=Vn[i.lane],s=new Jt,r=i.isHazard?y.crimson:n.color,o=new B(new Zt(.48,i.isHazard?.14:.11,10,i.isHazard?4:24),new ht({color:r})),l=new B(new Te(i.isHazard?.34:.24,0),new ht({color:i.isHazard?y.crimson:y.opticWhite}));s.add(o,l),s.position.set(i.lane*t-e,this.spawnY+5,.35),s.visible=!1,this.noteGroup.add(s),this.duelMeshes.set(i.id,s)}this.engine.audio.playMusic("action"),this.engine.audio.playSfx("burst",{volume:.9}),this.engine.flashScreen("rgba(0, 240, 255, 0.48)",280),this.engine.spawnFloatingText("PHASE II: HARMONIC OVERDRIVE DUEL!",null,"#00F0FF","lg"),this.engine.host.say(this.wing.phase2Line,{mood:"danger",duration:4.8}),this.statusMsg=`PHASE II DUEL: Hit ${this.duelRequired} falling chord rings! Press SPACE on RED spikes!`,this._renderSubHud()}pressLane(t){if(!(this.finished||t<0||t>7))if(this.phase===1){if(this.demoPlaying)return;this._pulsePipe(t,.5,.9,!0);const e=this.rounds[this.roundIdx];if(e[this.inputIdx]===t){this.inputIdx++;const i=this.engine.state.addScore(150,1,10);if(this.wingScore+=i,this.statusMsg=`CLEAN NOTE (${this.inputIdx}/${e.length})!`,this.inputIdx>=e.length){this.roundIdx++;const n=this.engine.state.addScore(420,2,18);if(this.wingScore+=n,this.engine.flashScreen("rgba(255, 215, 0, 0.35)",220),this.engine.spawnFloatingText(`HYMN ${this.roundIdx}/3 SHATTERED! +${n}`,null,"#FFD700","lg"),this.roundIdx>=this.rounds.length){this._startPhase2Duel();return}this._startEchoDemo()}}else this.engine.state.breakCombo(12),this.engine.audio.playErrorBuzz(),this.engine.addShake(.32),this.engine.flashScreen("rgba(255, 17, 51, 0.4)",200),this.engine.spawnFloatingText("DISCORD! REPLAYING HYMN...",null,"#FF1133","md"),this.engine.host.taunt("mistake",{cooldown:4.5,mood:"taunt"}),this._startEchoDemo();this._renderSubHud()}else{this._pulsePipe(t,.42,.92,!0);const e=.38;let i=null,n=1/0;for(const r of this.duelChart){if(r.judged||r.lane!==t)continue;const o=Math.abs(r.hitTime-this.duelTime);o<=e&&o<n&&(n=o,i=r)}if(!i)return;i.judged=!0;const s=this.duelMeshes.get(i.id);if(s&&(s.visible=!1),i.isHazard)i.result="bad",this.engine.state.breakCombo(16),this.engine.audio.playErrorBuzz(),this.engine.addShake(.45),this.engine.flashScreen("rgba(255, 17, 51, 0.5)",220),this.engine.spawnFloatingText("CURSED NOTE! USE SPACE!",s==null?void 0:s.position,"#FF1133","md");else{const r=n<.16;i.result=r?"perfect":"great",this.duelHits++;const o=this.engine.state.addScore(r?320:210,1,14);this.wingScore+=o,this.engine.addShake(r?.16:.08),this.engine.spawnBurst(s.position.clone(),{color:Vn[t].color,secondaryColor:y.gold,count:r?22:12,speed:8.5}),this.engine.spawnFloatingText(`${r?"PERFECT":"GREAT"}! +${o}`,s.position,r?"#FFD700":"#00F0FF",r?"md":"sm"),this.duelHits>=this.duelRequired&&this.engine.state.data.combo>=5&&this.engine.host.taunt("combo",{cooldown:5.5,mood:"combo"})}this._renderSubHud()}}shatterCorruption(){if(this.phase!==2||this.finished)return;const t=this.duelChart.find(n=>!n.judged&&n.isHazard&&Math.abs(n.hitTime-this.duelTime)<=.55);if(!t)return;t.judged=!0,t.result="parry",this.duelHits++;const e=this.duelMeshes.get(t.id);e&&(e.visible=!1);const i=this.engine.state.addScore(420,2,20);this.wingScore+=i,this.engine.audio.playSfx("slash",{volume:.8,rate:1.25}),this.engine.flashScreen("rgba(0, 240, 255, 0.42)",200),this.engine.addShake(.28),this.engine.spawnBurst(e.position.clone(),{color:y.cyan,secondaryColor:y.crimson,count:28,speed:10}),this.engine.spawnFloatingText(`DISSONANCE PARRIED! +${i}`,e.position,"#00F0FF","lg"),this._renderSubHud()}onPointerMove(t,e){if(this.finished)return;this.engine.raycaster.setFromCamera(e,this.engine.camera);const i=this.engine.raycaster.intersectObjects(this.keyMeshes,!0);this.engine.canvas.style.cursor=i.length?"pointer":"default"}onPointerDown(t,e){if(this.finished)return;this.engine.raycaster.setFromCamera(e,this.engine.camera);const i=this.engine.raycaster.intersectObjects(this.keyMeshes,!0);if(!i.length)return;let n=i[0].object;for(;n&&n.userData.lane===void 0;)n=n.parent;n&&this.pressLane(n.userData.lane)}onKeyDown(t){if(t.code==="Space"&&this.phase===2){t.preventDefault(),this.shatterCorruption();return}if(t.code==="KeyR"&&this.phase===1&&!this.demoPlaying){this._startEchoDemo();return}const e=Jm.indexOf(t.code);if(e!==-1){this.pressLane(e);return}const i=Qm.indexOf(t.code);i!==-1&&this.pressLane(i)}_renderSubHud(){var i,n;if(!this.hudEl)return;const t=this.rounds[Math.min(this.rounds.length-1,this.roundIdx)]||[],e=Vn.map(s=>`<button class="organ-key-btn" data-lane="${s.index}" style="border-color:${s.hex};color:${s.hex}"><strong>${s.key}</strong><span>${s.label}</span></button>`).join("");this.hudEl.innerHTML=`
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
    `,(i=document.getElementById("btn-org-replay"))==null||i.addEventListener("click",()=>{this.demoPlaying||this._startEchoDemo()}),(n=document.getElementById("btn-org-parry"))==null||n.addEventListener("click",()=>this.shatterCorruption()),this.hudEl.querySelectorAll(".organ-key-btn").forEach(s=>{s.addEventListener("click",()=>this.pressLane(Number(s.dataset.lane)))})}update(t,e){var i;if(!this.finished){this.timeLeft=Math.max(0,this.timeLeft-t);for(const n of this.shaders)n.uniforms.uTime&&(n.uniforms.uTime.value=e);if(this.phase===1&&this.demoPlaying&&(this.demoTimer-=t,this.demoTimer<=0)){const n=this.rounds[this.roundIdx];this.demoStep<n.length?(this._pulsePipe(n[this.demoStep],.48,.88,!0),this.demoStep++,this.demoTimer=.56):(this.demoPlaying=!1,this.statusMsg=`YOUR TURN! Repeat all ${n.length} glowing pipes (keys A–K or click)!`,this._renderSubHud())}if(this.phase===2){this.duelTime+=t;let n=0;for(const s of this.duelChart){const r=this.duelMeshes.get(s.id);if(s.judged)continue;const o=s.hitTime-this.duelTime;if(o<=this.fallDuration&&o>=-.4){n++;const l=1-o/this.fallDuration;r.visible=!0,r.position.y=this.spawnY+(this.hitY-this.spawnY)*l,r.rotation.z=e*(s.isHazard?6:2.2),r.scale.setScalar(.85+Math.max(0,1-Math.abs(o)*2.5)*.45)}else o<-.4?(s.judged=!0,r.visible=!1,s.isHazard?(s.result="dodged",this.engine.state.addScore(90,0,4)):(s.result="miss",this.engine.state.breakCombo(6))):n++}if(this.duelHits>=this.duelRequired&&(n===0||this.duelHits>=this.duelRequired+3)){this.finished=!0,this.wingScore+=this.engine.state.addScore(1400+Math.round(this.timeLeft*25),3,50),this.engine.audio.playSfx("portal",{volume:.95}),this.engine.flashScreen("rgba(0, 240, 255, 0.6)",380),this.engine.host.say(this.wing.clearLine,{mood:"clear",duration:4}),this.onWin&&this.onWin({wingScore:this.wingScore});return}if(n===0&&!this.finished){this.duelHits>=this.duelRequired?(this.finished=!0,this.wingScore+=this.engine.state.addScore(1400,3,50),this.engine.host.say(this.wing.clearLine,{mood:"clear",duration:4}),this.onWin&&this.onWin({wingScore:this.wingScore})):(this.engine.spawnFloatingText("ENCORE WAVE! KEEP PLAYING!",null,"#FF0099","lg"),this._startPhase2Duel());return}}for(let n=0;n<8;n++){this.keyPressAnim[n]=Math.max(0,this.keyPressAnim[n]-t*2.8);const s=this.keyPressAnim[n],r=this.keyMeshes[n];r.position.y=r.userData.baseY-s*.22,r.userData.mat.emissiveIntensity=.42+s*2.1,this.pipeBeams[n].uniforms.uTime.value=e,this.pipeBeams[n].uniforms.uOpacity.value=.06+s*.52}if(Math.floor(e*5)!==this._lastTick){this._lastTick=Math.floor(e*5);const n=(i=this.hudEl)==null?void 0:i.querySelector(".subhud-strip");if(n){const s=n.querySelectorAll(".subhud-pill .v");s[1]&&(s[1].textContent=`${this.timeLeft.toFixed(1)}s`)}}this.timeLeft<=0&&(this.finished=!0,this.onFail&&this.onFail({reason:"The cathedral organ fell silent!"}))}}dispose(){this.engine.canvas.style.cursor="default",this.hudEl&&(this.hudEl.innerHTML="")}}class eg{constructor(t,e,{bonusSeconds:i=0,onWin:n,onFail:s}={}){this.engine=t,this.wing=e,this.bonusSeconds=i,this.onWin=n,this.onFail=s,this.diff=t.state.getDifficulty(),this.phase=1,this.wingScore=0,this.timeLeft=Math.round(78*this.diff.timeMult)+i,this.board=null,this.movesMade=0,this.selected=-1,this.legalDests=[],this.hintMove=null,this.hintTimer=0,this.lavaIdx=-1,this.lavaCountdown=5.5,this.warpArmed=!1,this.warpFirst=-1,this.finished=!1,this.statusMsg="Swap GOLD knights to BOTTOM corners and MAGENTA knights to TOP corners!",this.tileMeshes=[],this.knightMeshes=new Map,this.hops=[],this.shaders=[],this.boardGroup=null,this.hudEl=document.getElementById("mode-subhud")}init(t){this.root=t,this.engine.scene.background=new Mt(y.obsidian),this.engine.scene.fog=new Ye(1705986,.022),this.engine.baseFov=54,t.add(new fi(y.gold,.52));const e=new te(y.gold,72,44,1.3);e.position.set(0,11,6);const i=new te(y.cyan,52,38,1.3);i.position.set(-10,6,1);const n=new te(y.magenta,52,38,1.3);n.position.set(10,6,1),t.add(e,i,n);const s=pi({tileScale:.38,accentA:y.solarOrange,accentB:y.cyan});this.shaders.push(s);const r=new B(new ye(46,46),s);r.rotation.x=-Math.PI/2,r.position.y=-2.4,t.add(r);const o=this.engine.buildMuralBackdrop(this.wing.mural,26,14.4,y.solarOrange);o.position.set(0,5.2,-12.2),t.add(o),this.boardGroup=new Jt,t.add(this.boardGroup),this.goldKnightMat=new zt({color:y.gold,emissive:y.moltenGold,emissiveIntensity:.62,metalness:.96,roughness:.12}),this.magKnightMat=Xe({tint:y.magenta,intensity:1.85,speed:2.2}),this.shaders.push(this.magKnightMat),this._startPhase(1),this.engine.audio.playMusic("puzzle"),this.engine.host.say(this.wing.introLine,{mood:"intro",duration:5})}_buildKnightStatue(t){const e=new Jt,i=t===1?this.goldKnightMat:this.magKnightMat,n=t===1?y.cyan:y.magenta,s=new B(new le(.48,.62,.28,16),i);s.position.y=.14;const r=new B(new le(.28,.44,.95,10),i);r.position.set(0,.72,-.05),r.rotation.x=.2;const o=new B(new At(.42,.78,.46),i);o.position.set(0,1.32,.08),o.rotation.x=-.3;const l=new B(new At(.36,.34,.72),i);l.position.set(0,1.62,.4),l.rotation.x=.28;const c=new B(new At(.14,.92,.24),new ht({color:n}));c.position.set(0,1.34,-.18),c.rotation.x=-.22;const h=new Je(.08,.28,4);for(const u of[-.14,.14]){const p=new B(h,i);p.position.set(u,1.94,.1),e.add(p);const g=new B(new In(.065,8,8),new ht({color:n}));g.position.set(u*1.15,1.72,.38),e.add(g)}const d=new B(new Zt(.56,.045,8,24),new ht({color:t===1?y.gold:y.magenta}));return d.rotation.x=Math.PI/2,d.position.y=.3,e.add(s,r,o,l,c,d),e.rotation.y=t===1?0:Math.PI,e.userData={side:t},e}_cellWorld(t){const i=Math.floor(t/3),n=t%3;return new P((n-1)*2.22,.14,(i-1)*2.22+.35)}_startPhase(t){for(this.phase=t,this.board=Wm(t),this.movesMade=0,this.selected=-1,this.legalDests=[],this.hintMove=null,this.hintTimer=0,this.lavaIdx=-1,this.lavaCountdown=t===2?4.8*this.diff.hazardRate:999,this.warpArmed=!1,this.warpFirst=-1,this.hops=[];this.boardGroup.children.length;)this.boardGroup.remove(this.boardGroup.children[0]);this.tileMeshes=[],this.knightMeshes.clear();const e=new B(new At(7.6,.42,7.6),new zt({color:y.gold,emissive:y.moltenGold,emissiveIntensity:.36,metalness:.96,roughness:.14}));e.position.set(0,-.22,.35),this.boardGroup.add(e);for(let n=0;n<9;n++){const s=this._cellWorld(n),r=n===4,o=this.board.goalGold.includes(n),l=this.board.goalMagenta.includes(n),c=r?1442350:o?3087360:l?3080228:n%2===0?722208:269614,h=new zt({color:c,emissive:o?y.moltenGold:l?y.magenta:9786,emissiveIntensity:o||l?.32:.25,metalness:.65,roughness:.2}),d=new B(new At(2.04,.22,2.04),h);if(d.position.set(s.x,0,s.z),d.userData={idx:n,mat:h,isGoldGoal:o,isMagGoal:l},o||l){const p=new B(new ci(.76,.92,4),new ht({color:o?y.gold:y.magenta,side:fe}));p.rotation.x=-Math.PI/2,p.rotation.z=Math.PI/4,p.position.y=.12,d.add(p)}const u=new B(new ci(.55,.75,24),new ht({color:y.emerald,side:fe,transparent:!0,opacity:0}));u.rotation.x=-Math.PI/2,u.position.y=.135,d.add(u),d.userData.ring=u,this.boardGroup.add(d),this.tileMeshes.push(d)}const i=new B(new Te(.45,0),new ht({color:y.solarOrange}));i.position.set(0,.55,.35),this.boardGroup.add(i),this.medallion=i;for(let n=0;n<9;n++){const s=this.board.cells[n];if(s===0)continue;const r=this._buildKnightStatue(s),o=this._cellWorld(n);r.position.set(o.x,.12,o.z),r.userData.idx=n,this.boardGroup.add(r),this.knightMeshes.set(n,r)}this.engine.camera.position.set(0,6.7,9.7),this.engine.camera.lookAt(0,1.25,-1.6),this.statusMsg=t===1?"PHASE I (8-Move Sprint): Move GOLD → bottom gold corners, MAGENTA → top magenta corners!":"PHASE II (Classic 7th Guest Guarini + Volcanic Marble): Full 4-corner swap!",this._renderSubHud()}_executeMove(t,e){const i=this.board.cells[t],n=this.knightMeshes.get(t);if(!n)return;const s=this.phase===2&&t===this.lavaIdx;this.board.cells[e]=i,this.board.cells[t]=0,this.knightMeshes.delete(t),this.knightMeshes.set(e,n),n.userData.idx=e;const r=n.position.clone(),o=this._cellWorld(e);this.hops.push({mesh:n,from:r,to:o,t:0}),this.movesMade++,this.selected=-1,this.legalDests=[],this.hintMove=null;const l=this.engine.state.addScore(s?260:120,1,s?16:8);if(this.wingScore+=l,this.engine.audio.playComboChime(this.engine.state.data.combo),this.engine.spawnBurst(o.clone().add(new P(0,.3,0)),{color:i===1?y.gold:y.magenta,secondaryColor:y.cyan,count:14,speed:6.5}),s&&this.engine.spawnFloatingText(`LAVA DODGE! +${l}`,o,"#39FF14","md"),fr(this.board))if(this.phase===1){this.wingScore+=this.engine.state.addScore(820,2,30),this.timeLeft+=Math.round(54*this.diff.timeMult),this.engine.audio.playSfx("burst",{volume:.9}),this.engine.flashScreen("rgba(255, 215, 0, 0.5)",280),this.engine.spawnFloatingText("PHASE I SWAPPED! GUARINI OVERDRIVE!",null,"#FFD700","lg"),this.engine.host.say(this.wing.phase2Line,{mood:"danger",duration:4.8}),this._startPhase(2);return}else{this.finished=!0,this.wingScore+=this.engine.state.addScore(1450+Math.round(this.timeLeft*25),3,45),this.engine.audio.playSfx("portal",{volume:.95}),this.engine.flashScreen("rgba(0, 255, 136, 0.55)",360),this.engine.host.say(this.wing.clearLine,{mood:"clear",duration:4}),this.onWin&&this.onWin({wingScore:this.wingScore});return}this._renderSubHud()}triggerHint(){const t=Zo(this.board);t&&(this.hintMove=t,this.hintTimer=4.5,this.selected=t.from,this.legalDests=jo(this.board,t.from),this.engine.state.breakCombo(0),this.engine.audio.playSfx("chime",{volume:.65}),this.statusMsg=`EYE VISION: Hop highlighted knight (${t.movesRemaining} optimal moves left)!`,this._renderSubHud())}armWarpSwap(){this.engine.state.data.overdrive<50||(this.warpArmed=!this.warpArmed,this.warpFirst=-1,this.statusMsg=this.warpArmed?"WARP SWAP ARMED! Click any 2 Knights to teleport-swap their positions!":"Warp Swap canceled.",this._renderSubHud())}_hitIndex(t){this.engine.raycaster.setFromCamera(t,this.engine.camera);const e=[...Array.from(this.knightMeshes.values()),...this.tileMeshes],i=this.engine.raycaster.intersectObjects(e,!0);if(!i.length)return-1;let n=i[0].object;for(;n&&n.userData.idx===void 0;)n=n.parent;return n?n.userData.idx:-1}onPointerMove(t,e){this.finished||(this.engine.canvas.style.cursor=this._hitIndex(e)!==-1?"pointer":"default")}onPointerDown(t,e){if(this.finished)return;const i=this._hitIndex(e);if(i!==-1){if(this.warpArmed){if(this.board.cells[i]===0)return;if(this.warpFirst===-1)this.warpFirst=i,this.statusMsg="Now click a SECOND Knight to warp-swap!",this._renderSubHud();else if(this.warpFirst!==i){if(!this.engine.state.consumeOverdrive(50))return;const n=this.warpFirst,s=i,r=this.board.cells[n],o=this.board.cells[s];this.board.cells[n]=o,this.board.cells[s]=r;const l=this.knightMeshes.get(n),c=this.knightMeshes.get(s);this.knightMeshes.set(n,c),this.knightMeshes.set(s,l),l.userData.idx=s,c.userData.idx=n,l.position.copy(this._cellWorld(s)),c.position.copy(this._cellWorld(n)),this.warpArmed=!1,this.warpFirst=-1,this.engine.audio.playSfx("burst",{volume:.9,rate:1.3}),this.engine.flashScreen("rgba(0, 240, 255, 0.45)",250),this.engine.spawnFloatingText("WARP SWAP!",null,"#00F0FF","lg"),fr(this.board)&&(this.phase===1?this._startPhase(2):(this.finished=!0,this.wingScore+=this.engine.state.addScore(1400,2,30),this.onWin&&this.onWin({wingScore:this.wingScore}))),this._renderSubHud()}return}if(this.selected!==-1&&this.legalDests.includes(i)){this._executeMove(this.selected,i);return}if(this.board.cells[i]!==0){const n=jo(this.board,i);if(this.selected===i&&n.length===1){this._executeMove(i,n[0]);return}this.selected=i,this.legalDests=n,this.engine.audio.playTone(480,.08,"triangle",.14),this._renderSubHud()}}}onKeyDown(t){t.code==="KeyH"?this.triggerHint():t.code==="KeyE"?this.armWarpSwap():t.code==="KeyR"&&this._startPhase(this.phase)}_renderSubHud(){var i,n,s,r;if(!this.hudEl||!this.board)return;const t=this.engine.state.data.overdrive>=50,e=((i=Zo(this.board))==null?void 0:i.movesRemaining)??0;this.hudEl.innerHTML=`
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
    `,(n=document.getElementById("btn-kn-hint"))==null||n.addEventListener("click",()=>this.triggerHint()),(s=document.getElementById("btn-kn-warp"))==null||s.addEventListener("click",()=>this.armWarpSwap()),(r=document.getElementById("btn-kn-reset"))==null||r.addEventListener("click",()=>this._startPhase(this.phase))}update(t,e){if(!this.finished){this.timeLeft=Math.max(0,this.timeLeft-t),this.hintTimer=Math.max(0,this.hintTimer-t),this.hintTimer<=0&&(this.hintMove=null);for(const i of this.shaders)i.uniforms.uTime&&(i.uniforms.uTime.value=e);this.medallion&&(this.medallion.rotation.y=e*1.8);for(let i=this.hops.length-1;i>=0;i--){const n=this.hops[i];n.t=Math.min(1,n.t+t*6.5),n.mesh.position.lerpVectors(n.from,n.to,n.t),n.mesh.position.y+=Math.sin(n.t*Math.PI)*1.85,n.t>=1&&this.hops.splice(i,1)}if(this.phase===2&&(this.lavaCountdown-=t,this.lavaCountdown<=0)){this.lavaIdx!==-1&&this.board.cells[this.lavaIdx]!==0&&(this.timeLeft=Math.max(1,this.timeLeft-3.5),this.engine.state.breakCombo(8),this.engine.audio.playErrorBuzz(),this.engine.addShake(.32),this.engine.spawnBurst(this._cellWorld(this.lavaIdx),{color:y.crimson,secondaryColor:y.solarOrange,count:20,speed:8}),this.engine.spawnFloatingText("SCORCHED! -3.5s",this._cellWorld(this.lavaIdx),"#FF1133","md"));const i=[];for(let n=0;n<9;n++)this.board.cells[n]!==0&&i.push(n);this.lavaIdx=i[Math.floor(Math.random()*i.length)]??-1,this.lavaCountdown=4.5*this.diff.hazardRate}for(let i=0;i<9;i++){const n=this.tileMeshes[i].userData.ring;this.hintMove&&i===this.hintMove.to?(n.material.color.setHex(y.cyan),n.material.opacity=.72+Math.sin(e*11)*.28):this.legalDests.includes(i)?(n.material.color.setHex(y.emerald),n.material.opacity=.7+Math.sin(e*8)*.25):i===this.selected||i===this.warpFirst?(n.material.color.setHex(y.opticWhite),n.material.opacity=.95):this.phase===2&&i===this.lavaIdx?(n.material.color.setHex(y.crimson),n.material.opacity=.55+Math.sin(e*15)*.45):n.material.opacity=0}if(Math.floor(e*10)!==this._lastTick){this._lastTick=Math.floor(e*10);const i=document.getElementById("kn-clock");i&&(i.textContent=`${this.timeLeft.toFixed(1)}s`)}this.timeLeft<=0&&(this.finished=!0,this.onFail&&this.onFail({reason:"The Gallery knights turned to ash!"}))}}dispose(){this.engine.canvas.style.cursor="default",this.hudEl&&(this.hudEl.innerHTML="")}}class ig{constructor(t,e,{bonusSeconds:i=0,onWin:n,onFail:s}={}){this.engine=t,this.wing=e,this.bonusSeconds=i,this.onWin=n,this.onFail=s,this.diff=t.state.getDifficulty(),this.phase=1,this.wingScore=0,this.timeLeft=Math.round(74*this.diff.timeMult)+i,this.puzzle=null,this.trace=null,this.hintKey=null,this.hintTimer=0,this.bellTimer=9,this.finished=!1,this.statusMsg="Click 24K gold Diamond Prisms to rotate lasers through ALL Crystal Eyes!",this.mirrorMeshes=new Map,this.targetMeshes=new Map,this.bells=[],this.shaders=[],this.boardGroup=null,this.beamGroup=null,this.hudEl=document.getElementById("mode-subhud")}init(t){this.root=t,this.engine.scene.background=new Mt(y.obsidian),this.engine.scene.fog=new Ye(1114664,.022),this.engine.baseFov=54,t.add(new fi(y.ultraviolet,.62));const e=new te(y.cyan,68,44,1.3);e.position.set(0,11,5);const i=new te(y.magenta,50,38,1.3);i.position.set(-10,6,1);const n=new te(y.acidLime,45,38,1.3);n.position.set(10,6,1),t.add(e,i,n);const s=pi({tileScale:.38,accentA:y.ultraviolet,accentB:y.cyan});this.shaders.push(s);const r=new B(new ye(46,46),s);r.rotation.x=-Math.PI/2,r.position.y=-2.4,t.add(r);const o=this.engine.buildMuralBackdrop(this.wing.mural,26,14.4,y.ultraviolet);o.position.set(0,5.2,-12.2),t.add(o);const l=new zt({color:y.gold,emissive:y.moltenGold,emissiveIntensity:.45,metalness:.96,roughness:.14});for(const c of[-7.4,7.4]){const h=new Jt;h.position.set(c,7.2,-4);const d=new B(new Je(1.15,2.2,14,1,!0),l);d.position.y=-2;const u=new B(new In(.28,10,10),new ht({color:y.cyan}));u.position.y=-3,h.add(d,u),t.add(h),this.bells.push({piv:h,side:c<0?-1:1})}this.boardGroup=new Jt,this.beamGroup=new Jt,t.add(this.boardGroup,this.beamGroup),this._startPhase(1),this.engine.audio.playMusic("puzzle"),this.engine.host.say(this.wing.introLine,{mood:"intro",duration:5})}_cellWorld(t,e){const{size:i}=this.puzzle,n=i===5?1.56:1.32,s=(i-1)*n/2;return new P(e*n-s,.55,t*n-s+.3)}_startPhase(t){for(this.phase=t,this.puzzle=Km(t),this.hintKey=null,this.hintTimer=0,this.bellTimer=9;this.boardGroup.children.length;)this.boardGroup.remove(this.boardGroup.children[0]);this.mirrorMeshes.clear(),this.targetMeshes.clear();const{size:e}=this.puzzle,i=e===5?1.56:1.32,n=e*i+.9,s=new zt({color:y.gold,emissive:y.moltenGold,emissiveIntensity:.4,metalness:.96,roughness:.14}),r=new B(new Zt(n*.58,.16,10,8),s);r.rotation.x=Math.PI/2,r.position.set(0,-.05,.3),this.boardGroup.add(r);const o=new B(new At(n,.3,n),new zt({color:y.indigoVoid,emissive:y.ultraviolet,emissiveIntensity:.25,metalness:.85,roughness:.16}));o.position.set(0,-.18,.3),this.boardGroup.add(o);for(let c=0;c<e;c++)for(let h=0;h<e;h++){const d=this._cellWorld(c,h),u=new B(new At(i*.9,.1,i*.9),new zt({color:(c+h)%2===0?656415:1246772,metalness:.6,roughness:.25}));u.position.set(d.x,0,d.z),this.boardGroup.add(u)}for(const c of this.puzzle.emitters){const h=this._cellWorld(c.r,c.c),d=new B(new Te(.46,0),new ht({color:c.color}));d.position.copy(h);const u=new B(new Zt(.56,.06,8,18),s);u.rotation.x=Math.PI/2,u.position.set(h.x,.2,h.z),this.boardGroup.add(d,u)}const l=Xe({tint:y.crimson,intensity:1.4});this.shaders.push(l);for(const c of this.puzzle.walls){const[h,d]=c.split(",").map(Number),u=this._cellWorld(h,d),p=new B(new At(i*.72,1.35,i*.72),l);p.position.set(u.x,.68,u.z),this.boardGroup.add(p)}for(const c of this.puzzle.targets){const[h,d]=c.split(",").map(Number),u=this._cellWorld(h,d),p=new zt({color:y.indigoVoid,emissive:y.ultraviolet,emissiveIntensity:.45,metalness:.4,roughness:.1}),g=new B(new Te(.4,1),p);g.position.copy(u);const v=new B(new Zt(.54,.05,8,22),new ht({color:y.ultraviolet}));v.rotation.x=Math.PI/2,v.position.set(u.x,.16,u.z),this.boardGroup.add(g,v),this.targetMeshes.set(c,{eye:g,mat:p,ring:v})}for(const[c,h]of Object.entries(this.puzzle.mirrors)){const[d,u]=c.split(",").map(Number),p=this._cellWorld(d,u),g=new Jt;g.position.set(p.x,.55,p.z);const v=new B(new At(i*.86,.92,.14),new zt({color:y.opticWhite,emissive:y.cyan,emissiveIntensity:.55,metalness:.98,roughness:.05})),m=new B(new At(i*.92,.18,.2),s);m.position.y=.48;const f=new B(new le(.48,.54,.16,12),s);f.position.y=-.45;const S=new B(new le(i*.46,i*.46,1.1,8),new ht({visible:!1})),b=new B(new ci(.55,.72,24),new ht({color:y.acidLime,side:fe,transparent:!0,opacity:0}));b.rotation.x=-Math.PI/2,b.position.y=-.35,g.add(v,m,f,S,b),g.rotation.y=h===1?Math.PI/4:-Math.PI/4,g.userData={mk:c,targetRot:g.rotation.y,hintRing:b},this.boardGroup.add(g),this.mirrorMeshes.set(c,g)}this.engine.camera.position.set(0,e===5?6.8:7.5,e===5?9.8:10.8),this.engine.camera.lookAt(0,1.15,-1.6),this._retrace(),this.statusMsg=t===1?"PHASE I (5×5): Rotate gold diamond prisms so the CYAN laser lights all 3 Crystal Eyes!":"PHASE II (6×6): TWIN BEAMS — Align CYAN & MAGENTA lasers through all 6 Crystal Eyes!",this._renderSubHud()}_retrace(){for(;this.beamGroup.children.length;)this.beamGroup.remove(this.beamGroup.children[0]);this.trace=$m(this.puzzle);const t=new Set(this.trace.litTargets);for(const[e,i]of this.targetMeshes.entries()){const n=t.has(e);i.mat.emissive.setHex(n?y.gold:y.ultraviolet),i.mat.emissiveIntensity=n?1.8:.35,i.ring.material.color.setHex(n?y.acidLime:y.ultraviolet)}for(const e of this.trace.beams)for(let i=0;i<e.points.length-1;i++){const n=this._cellWorld(e.points[i][0],e.points[i][1]),r=this._cellWorld(e.points[i+1][0],e.points[i+1][1]).clone().sub(n),o=r.length();if(o<.02)continue;const l=new B(new le(.065,.065,o,8),new ht({color:y.opticWhite}));l.position.copy(n).addScaledVector(r,.5),l.quaternion.setFromUnitVectors(new P(0,1,0),r.clone().normalize());const c=new B(new le(.16,.16,o,8),new ht({color:e.emitter.color,transparent:!0,opacity:.65,blending:di,depthWrite:!1}));c.position.copy(l.position),c.quaternion.copy(l.quaternion),this.beamGroup.add(l,c)}}_rotateMirror(t){const e=this.trace.litTargets.length,i=this.puzzle.mirrors[t]===1?2:1;this.puzzle.mirrors[t]=i;const n=this.mirrorMeshes.get(t);n&&(n.userData.targetRot=i===1?Math.PI/4:-Math.PI/4),this.hintKey===t&&i===this.puzzle.solutionMirrors[t]&&(this.hintKey=null),this._retrace();const s=this.trace.litTargets.length;if(s>e){const r=this.engine.state.addScore(220*(s-e),1,16);this.wingScore+=r,this.engine.audio.playComboChime(this.engine.state.data.combo),this.engine.spawnBurst(n.position.clone(),{color:y.acidLime,secondaryColor:y.cyan,count:18,speed:8}),this.engine.spawnFloatingText(`EYE IGNITED! +${r}`,n.position,"#39FF14","md")}else this.engine.audio.playTone(620,.08,"sine",.15);if(this.trace.solved)if(this.phase===1){this.wingScore+=this.engine.state.addScore(850,2,30),this.timeLeft+=Math.round(48*this.diff.timeMult),this.engine.audio.playSfx("burst",{volume:.92}),this.engine.flashScreen("rgba(0, 240, 255, 0.5)",280),this.engine.spawnFloatingText("WEB I ALIGNED! TWIN-BEAM PHASE II!",null,"#00F0FF","lg"),this.engine.host.say(this.wing.phase2Line,{mood:"danger",duration:4.8}),this._startPhase(2);return}else{this.finished=!0,this.wingScore+=this.engine.state.addScore(1550+Math.round(this.timeLeft*25),3,50),this.engine.audio.playSfx("portal",{volume:.95}),this.engine.flashScreen("rgba(255, 215, 0, 0.6)",380),this.engine.host.say(this.wing.clearLine,{mood:"clear",duration:4}),this.onWin&&this.onWin({wingScore:this.wingScore});return}this._renderSubHud()}triggerHint(){const t=Object.keys(this.puzzle.solutionMirrors).find(e=>this.puzzle.mirrors[e]!==this.puzzle.solutionMirrors[e]);t&&(this.hintKey=t,this.hintTimer=4.8,this.engine.state.breakCombo(0),this.engine.audio.playSfx("chime",{volume:.65}),this.statusMsg="EYE VISION: Rotate the pulsing ACID-LIME diamond prism!",this._renderSubHud())}triggerAlignOverdrive(){if(!this.engine.state.consumeOverdrive(50))return;let t=0;for(const[e,i]of Object.entries(this.puzzle.solutionMirrors))if(this.puzzle.mirrors[e]!==i&&t<2){this.puzzle.mirrors[e]=i;const n=this.mirrorMeshes.get(e);n&&(n.userData.targetRot=i===1?Math.PI/4:-Math.PI/4),t++}this._retrace(),this.engine.audio.playSfx("burst",{volume:.9,rate:1.25}),this.engine.flashScreen("rgba(57, 255, 20, 0.45)",250),this.engine.spawnFloatingText(`PRISM ALIGN ×${t}!`,null,"#39FF14","lg"),this.trace.solved&&(this.phase===1?this._startPhase(2):(this.finished=!0,this.wingScore+=this.engine.state.addScore(1400,2,35),this.onWin&&this.onWin({wingScore:this.wingScore}))),this._renderSubHud()}_hitMirror(t){this.engine.raycaster.setFromCamera(t,this.engine.camera);const e=this.engine.raycaster.intersectObjects(Array.from(this.mirrorMeshes.values()),!0);if(!e.length)return null;let i=e[0].object;for(;i&&!i.userData.mk;)i=i.parent;return i?i.userData.mk:null}onPointerMove(t,e){this.finished||(this.engine.canvas.style.cursor=this._hitMirror(e)?"pointer":"default")}onPointerDown(t,e){if(this.finished)return;const i=this._hitMirror(e);i&&this._rotateMirror(i)}onKeyDown(t){t.code==="KeyH"?this.triggerHint():t.code==="KeyE"?this.triggerAlignOverdrive():t.code==="KeyR"&&this._startPhase(this.phase)}_renderSubHud(){var e,i,n;if(!this.hudEl||!this.puzzle||!this.trace)return;const t=this.engine.state.data.overdrive>=50;this.hudEl.innerHTML=`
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
    `,(e=document.getElementById("btn-web-hint"))==null||e.addEventListener("click",()=>this.triggerHint()),(i=document.getElementById("btn-web-od"))==null||i.addEventListener("click",()=>this.triggerAlignOverdrive()),(n=document.getElementById("btn-web-reset"))==null||n.addEventListener("click",()=>this._startPhase(this.phase))}update(t,e){if(!this.finished){this.timeLeft=Math.max(0,this.timeLeft-t),this.hintTimer=Math.max(0,this.hintTimer-t),this.hintTimer<=0&&(this.hintKey=null);for(const i of this.shaders)i.uniforms.uTime&&(i.uniforms.uTime.value=e);for(const i of this.bells)i.piv.rotation.z=Math.sin(e*2.1+i.side)*.24*i.side;for(const[i,n]of this.mirrorMeshes.entries())n.rotation.y+=(n.userData.targetRot-n.rotation.y)*Math.min(1,t*16),n.userData.hintRing.material.opacity=i===this.hintKey?.65+Math.sin(e*11)*.35:0;for(const i of this.targetMeshes.values())i.eye.rotation.y=e*2.4,i.eye.rotation.x=e*1.4;if(Math.floor(e*10)!==this._lastTick){this._lastTick=Math.floor(e*10);const i=document.getElementById("web-clock");i&&(i.textContent=`${this.timeLeft.toFixed(1)}s`)}this.timeLeft<=0&&(this.finished=!0,this.onFail&&this.onFail({reason:"The Belfry midnight bell tolled!"}))}}dispose(){this.engine.canvas.style.cursor="default",this.hudEl&&(this.hudEl.innerHTML="")}}const Rs=[-4.2,0,4.2],ng=["KeyA","KeyS","KeyD"],sg=["Digit1","Digit2","Digit3"];class ag{constructor(t,{onVictory:e,onFail:i}={}){this.engine=t,this.onVictory=e,this.onFail=i,this.diff=t.state.getDifficulty(),this.ringPhase=1,this.bossHp=300,this.bossMaxHp=300,this.playerHp=5,this.maxPlayerHp=5,this.scoreEarned=0,this.parries=0,this.orbTimer=1.1,this.beamState="idle",this.beamTimer=6.2,this.shieldFlash=0,this.orbs=[],this.armorRings=[],this.sigils=[],this.shaders=[],this.bossEye=null,this.finished=!1,this.statusMsg="DEFLECT incoming orbs [A/S/D or CLICK] & reflect RED eye-beams with [SPACE]!",this.hudEl=document.getElementById("mode-subhud")}init(t){this.root=t,this.engine.scene.background=new Mt(y.obsidian),this.engine.scene.fog=new Ye(1442086,.018),this.engine.baseFov=62,t.add(new fi(y.ultraviolet,.7));const e=new te(y.gold,85,54,1.2);e.position.set(0,11,6);const i=new te(y.crimson,62,46,1.3);i.position.set(-12,7,0);const n=new te(y.emerald,62,46,1.3);n.position.set(12,7,0),t.add(e,i,n);const s=pi({tileScale:.36,accentA:y.ultraviolet,accentB:y.crimson,pulseSpeed:2.2});this.shaders.push(s);const r=new B(new ye(52,52),s);r.rotation.x=-Math.PI/2,r.position.y=-2,t.add(r);const o=this.engine.buildMuralBackdrop("./assets/plates/attic_vorath_throne.jpg",32,17.8,y.gold);o.position.set(0,6.2,-16.5),t.add(o),this.bossEye=this.engine.buildEyeOfVorath(2.55,{irisA:y.ultraviolet,irisB:y.crimson}),this.bossEye.position.set(0,5.2,-9.2),t.add(this.bossEye),this.shaders.push(this.bossEye.userData.eyeMat,this.bossEye.userData.oilMat);const l=new zt({color:y.gold,emissive:y.moltenGold,emissiveIntensity:.55,metalness:.96,roughness:.12}),c=[y.cyan,y.magenta,y.gold];for(let d=0;d<3;d++){const u=new B(new Zt(3.4+d*.72,.16,12,48),d===2?l:Xe({tint:c[d],intensity:1.7}));u.material.uniforms&&this.shaders.push(u.material),u.position.copy(this.bossEye.position),t.add(u),this.armorRings.push(u)}const h=[y.cyan,y.gold,y.magenta];for(let d=0;d<3;d++){const u=new B(new ci(.85,1.08,28),new ht({color:h[d],side:fe,transparent:!0,opacity:.55}));u.position.set(Rs[d],2,2.2),t.add(u)}this.beamMesh=new B(new le(.18,2.8,18,16,1,!0),new ht({color:y.crimson,transparent:!0,opacity:0,side:fe,blending:di,depthWrite:!1})),this.beamMesh.rotation.x=Math.PI/2,this.beamMesh.position.set(0,3.6,-1.5),t.add(this.beamMesh),this.engine.camera.position.set(0,3.8,10.6),this.engine.camera.lookAt(0,4.4,-9.2),this._spawnOrb(0,-4),this._spawnOrb(2,-7.5),this.engine.audio.playMusic("action"),this.engine.host.say("YOU REACHED MY ATTIC?! Shatter all three astrolabe rings — if your hands survive!",{mood:"danger",tag:"ATTIC BOSS · UNCLE VORATH",duration:5.5}),this._renderSubHud()}_spawnOrb(t=null,e=-8.5){const i=t!==null?t:Math.floor(Math.random()*3),n=[y.cyan,y.gold,y.magenta],s=new Jt,r=new B(new ts(.68,0),Xe({tint:n[i],intensity:2}));this.shaders.push(r.material);const o=new B(new Zt(.92,.08,8,24),new ht({color:n[i]}));s.add(r,o),s.position.set(Rs[i]*.25,4.8,e),s.userData={lane:i,orbRef:s},this.root.add(s),this.orbs.push({lane:i,mesh:s,halo:o,z:e,state:"incoming",speed:(8.2+this.ringPhase*2.1)/this.diff.hazardRate})}_damageBoss(t,e,i=null,n="#FFD700"){const s=Math.ceil(this.bossHp/100);this.bossHp=Math.max(0,this.bossHp-t);const r=Math.ceil(this.bossHp/100),o=this.engine.state.addScore(t*12,1,14);if(this.scoreEarned+=o,this.engine.audio.playSfx("impact",{volume:.82,rate:1.1}),this.engine.addShake(.32),this.engine.addHitStop(.032),this.engine.spawnBurst(i||this.bossEye.position.clone(),{color:y.gold,secondaryColor:y.cyan,count:26,speed:12,scale:1.4}),this.engine.spawnFloatingText(`${e} -${t} HP`,i||this.bossEye.position,n,"lg"),r<s&&s>=1){const l=3-s;this.armorRings[l]&&(this.armorRings[l].visible=!1,this.engine.audio.playSfx("burst",{volume:1,rate:.9}),this.engine.flashScreen("rgba(255, 215, 0, 0.65)",360),this.engine.addShake(.75),this.engine.spawnBurst(this.bossEye.position.clone(),{color:y.gold,secondaryColor:y.magenta,count:54,speed:16,scale:1.8})),this.bossHp>0&&(this.ringPhase=4-r,this.engine.host.say(this.ringPhase===2?"MY FIRST RING SHATTERED?! Faster! Let the astrolabe burn!":"FINAL RING!! No guest has ever pushed the Seventh Eye this far!",{mood:"danger",duration:4.5}))}this.bossHp<=0&&!this.finished&&(this.finished=!0,this.scoreEarned+=this.engine.state.addScore(2500,5,100),this.engine.audio.playSfx("portal",{volume:1}),this.engine.flashScreen("rgba(0, 255, 136, 0.75)",480),this.engine.spawnFloatingText("ASTROLABE EYE SHATTERED!",null,"#00FF88","lg"),this.onVictory&&this.onVictory({scoreEarned:this.scoreEarned,parries:this.parries})),this._renderSubHud()}deflectLane(t){if(this.finished)return;let e=null,i=-1/0;for(const n of this.orbs)n.state!=="incoming"||n.lane!==t||n.z>-4.8&&n.z<5.6&&n.z>i&&(i=n.z,e=n);e&&(e.state="reflected",this.parries++,e.halo.material.color.setHex(y.acidLime),this.engine.audio.playSfx("slash",{volume:.82,rate:1.25}),this.engine.kickFov(6),this.engine.flashScreen("rgba(0, 240, 255, 0.28)",140),this.statusMsg="DEFLECTED! Orb rocketing back into Vorath’s Eye!",this._renderSubHud())}triggerPrismShield(){this.finished||(this.shieldFlash=.35,this.beamState==="telegraph"||this.beamState==="firing"?(this.beamState="idle",this.beamTimer=Math.max(4.4,7.6-this.ringPhase*.9),this.beamMesh.material.opacity=0,this.engine.audio.playSfx("burst",{volume:.95,rate:1.3}),this.engine.flashScreen("rgba(0, 240, 255, 0.62)",260),this._damageBoss(45,"BEAM REFLECT CRIT!",null,"#00F0FF"),this.statusMsg="PERFECT PRISM REFLECT! +45 CRITICAL DAMAGE!"):this.engine.state.consumeOverdrive(50)?(this.engine.flashScreen("rgba(255, 215, 0, 0.55)",280),this._damageBoss(40,"OVERDRIVE NOVA!",null,"#FFD700")):this.engine.audio.playTone(380,.1,"triangle",.15),this._renderSubHud())}_hurtPlayer(t){this.playerHp=Math.max(0,this.playerHp-1),this.engine.state.breakCombo(20),this.engine.audio.playErrorBuzz(),this.engine.addShake(.72),this.engine.addHitStop(.06),this.engine.flashScreen("rgba(255, 17, 51, 0.68)",300),this.engine.spawnFloatingText(t,null,"#FF1133","lg"),this.playerHp<=0&&!this.finished&&(this.finished=!0,this.onFail&&this.onFail({reason:"The Seventh Eye overwhelmed your Prism Shield!"})),this._renderSubHud()}onPointerDown(t,e){if(this.finished)return;this.engine.raycaster.setFromCamera(e,this.engine.camera);const i=this.orbs.filter(s=>s.state==="incoming").map(s=>s.mesh),n=this.engine.raycaster.intersectObjects(i,!0);if(n.length){let s=n[0].object;for(;s&&s.userData.lane===void 0;)s=s.parent;if(s){this.deflectLane(s.userData.lane);return}}e.x<-.28?this.deflectLane(0):e.x>.28?this.deflectLane(2):this.deflectLane(1)}onKeyDown(t){const e=ng.indexOf(t.code);if(e!==-1){this.deflectLane(e);return}const i=sg.indexOf(t.code);if(i!==-1){this.deflectLane(i);return}(t.code==="Space"||t.code==="KeyE")&&(t.preventDefault(),this.triggerPrismShield())}_renderSubHud(){var n;if(!this.hudEl)return;const t=Math.max(0,this.bossHp/this.bossMaxHp*100),e="♦".repeat(this.playerHp)+"·".repeat(Math.max(0,this.maxPlayerHp-this.playerHp)),i=this.engine.state.data.overdrive>=50;this.hudEl.innerHTML=`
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
    `,(n=document.getElementById("btn-boss-shield"))==null||n.addEventListener("click",()=>this.triggerPrismShield())}update(t,e){if(!this.finished){for(const i of this.shaders)i.uniforms.uTime&&(i.uniforms.uTime.value=e);this.bossEye.position.y=5.2+Math.sin(e*2.2)*.35,this.bossEye.userData.eyeMat.uniforms.uRage.value=.25+(this.ringPhase-1)*.35+(this.beamState!=="idle"?.4:0),this.armorRings.forEach((i,n)=>{i.position.copy(this.bossEye.position),i.rotation.x=e*(.65+n*.35)*(n%2===0?1:-1),i.rotation.y=e*(.45+n*.28)}),this.orbTimer-=t,this.orbTimer<=0&&(this._spawnOrb(),this.orbTimer=Math.max(.78,(1.85-this.ringPhase*.28)*this.diff.hazardRate));for(let i=this.orbs.length-1;i>=0;i--){const n=this.orbs[i];if(n.mesh.rotation.y=e*4.5,n.state==="incoming"){n.z+=n.speed*t;const s=Math.max(0,Math.min(1,(n.z+8.5)/11.2));n.mesh.position.set(Rs[n.lane]*(.25+s*.75),4.8-s*2.8+Math.sin(s*Math.PI)*.9,n.z),n.z>-4.8&&n.z<5.2&&n.halo.scale.setScalar(1.15+Math.sin(e*20)*.15),n.z>6.2&&(this.root.remove(n.mesh),this.orbs.splice(i,1),this._hurtPlayer("ORB IMPACT! -1 ♦"))}else{n.z-=28*t;const s=Math.max(0,Math.min(1,(n.z+9)/11.5));if(n.mesh.position.set(Rs[n.lane]*s,5.2-s*2.6,n.z),n.z<=-8.6){const r=n.mesh.position.clone();this.root.remove(n.mesh),this.orbs.splice(i,1),this._damageBoss(25,"PARRY STRIKE!",r,"#FFD700")}}}this.beamTimer-=t,this.beamState==="idle"&&this.beamTimer<=0?(this.beamState="telegraph",this.beamTimer=1.45,this.engine.audio.playSfx("bell",{volume:.75,rate:1.15}),this.statusMsg="⚠ CRIMSON EYE-BEAM CHARGING — PRESS [SPACE] TO REFLECT!",this._renderSubHud()):this.beamState==="telegraph"?(this.beamMesh.material.opacity=.22+Math.sin(e*32)*.14,this.beamMesh.scale.set(.35,1,.35),this.beamTimer<=0&&(this.beamState="firing",this.beamTimer=.45,this.beamMesh.material.opacity=.85,this.beamMesh.scale.set(1.2,1,1.2),this._hurtPlayer("EYE-BEAM HIT! USE [SPACE]!"))):this.beamState==="firing"&&(this.beamMesh.material.opacity=Math.max(0,this.beamTimer*1.8),this.beamTimer<=0&&(this.beamState="idle",this.beamTimer=Math.max(4.8,8.2-this.ringPhase*1),this.beamMesh.material.opacity=0))}}dispose(){this.hudEl&&(this.hudEl.innerHTML="")}}const rg={banquet:Vl,lab:jm,study:Zm,chapel:tg,gallery:eg,belfry:ig};class og{constructor(){this.canvas=document.getElementById("game-canvas"),this.state=new Zl,this.audio=new nc(this.state),this.host=new ac(this.state,this.audio),this.engine=new Rm(this.canvas,this.state,this.audio,this.host),this.touchPad=new Pm(this.engine,this),this.engine.onBeforeTick=t=>this.touchPad.tick(t),this.engine.onRumble=(t,e,i)=>this.touchPad.rumble(t,e,i),this.topHud=document.getElementById("top-hud"),this.foyerBar=document.getElementById("foyer-bar"),this.titleScreen=document.getElementById("title-screen"),this.titleMeta=document.getElementById("title-meta"),this.resultModal=document.getElementById("result-modal"),this.blitzModal=document.getElementById("blitz-modal"),this.pauseModal=document.getElementById("pause-modal"),this.hudScore=document.getElementById("hud-score"),this.hudCombo=document.getElementById("hud-combo"),this.hudOdFill=document.getElementById("hud-od-fill"),this.hudOdPct=document.getElementById("hud-od-pct"),this.hudSeals=document.getElementById("hud-seals"),this.muteBtn=document.getElementById("btn-mute"),this.state.subscribe(()=>this.syncHud()),this._bindUi(),this._buildBlitzGrid(),this._syncSettingsInputs(),this.syncHud(),this.showTitle(),this.engine.start(),window.__VORATH_GAME__={showTitle:()=>this.showTitle(),enterFoyer:()=>this.enterFoyer(),launchChase:(t,e=!0)=>this.launchWingChase(ns(t),{skipFmv:e}),launchPuzzle:(t,e=!0)=>this.launchWingPuzzle(ns(t),8,{skipFmv:e}),launchEscape:(t,e=!1)=>this.launchWingEscape(ns(t),{isFinal:e}),launchAtticBoss:(t=!0)=>this.launchAtticBoss({skipFmv:t}),setTouchDeck:t=>{this.state.updateSetting("touchDeck",t),this.touchPad.refreshVisibility()},showFmvPreview:t=>{const e=ns(t);return this.host.playFmvBeat({videoUrl:e.fmv,tag:`WING ${e.roman} · APPARITION VISION`,title:`${e.name}: ${e.puzzleTitle}`,subtitle:e.introLine,durationMs:12e3,accent:e.accentHex})},skipFmv:()=>this.host.skipFmv(),showVictory:()=>this.showFinalVictory({timeLeft:24.5,shardsCollected:6,gatesSmashed:4,caughtCount:0}),getState:()=>({...this.state.data}),getActiveMode:()=>this.engine.activeMode}}_bindUi(){var t,e,i,n,s,r,o,l,c,h,d,u,p,g,v,m,f,S,b;document.querySelectorAll(".diff-btn").forEach(_=>{_.addEventListener("click",()=>{this.audio.unlock(),this.audio.playTone(540,.08,"triangle",.14),this.state.setDifficulty(_.dataset.diff),document.querySelectorAll(".diff-btn").forEach(C=>C.classList.toggle("active",C===_))})}),(t=document.getElementById("btn-enter-manor"))==null||t.addEventListener("click",()=>{this.audio.unlock(),this.audio.playSfx("portal",{volume:.72}),this.enterFoyer(!0)}),(e=document.getElementById("btn-title-blitz"))==null||e.addEventListener("click",()=>{this.audio.unlock(),this.blitzModal.classList.remove("hidden")}),(i=document.getElementById("btn-blitz-open"))==null||i.addEventListener("click",()=>{this.blitzModal.classList.remove("hidden")}),(n=document.getElementById("btn-blitz-close"))==null||n.addEventListener("click",()=>{this.blitzModal.classList.add("hidden")}),(s=document.getElementById("btn-blitz-attic-boss"))==null||s.addEventListener("click",()=>{this.blitzModal.classList.add("hidden"),this.titleScreen.classList.add("hidden"),this.launchAtticBoss()}),(r=document.getElementById("btn-blitz-final-escape"))==null||r.addEventListener("click",()=>{this.blitzModal.classList.add("hidden"),this.titleScreen.classList.add("hidden"),this.launchWingEscape(Se[3],{isFinal:!0})}),(o=document.getElementById("btn-home-foyer"))==null||o.addEventListener("click",()=>{this.resultModal.classList.add("hidden"),this.pauseModal.classList.add("hidden"),this.engine.paused=!1,this.enterFoyer(!1)}),(l=this.muteBtn)==null||l.addEventListener("click",()=>{this.audio.unlock(),this.state.updateSetting("muted",!this.state.data.settings.muted),this.audio.applyVolumes()}),(c=document.getElementById("btn-pause"))==null||c.addEventListener("click",()=>this.togglePause()),(h=document.getElementById("btn-resume"))==null||h.addEventListener("click",()=>this.togglePause(!1)),(d=document.getElementById("btn-pause-foyer"))==null||d.addEventListener("click",()=>{this.togglePause(!1),this.enterFoyer(!1)}),(u=document.getElementById("btn-reset-save"))==null||u.addEventListener("click",()=>{this.state.resetCampaign(),this._buildBlitzGrid(),this.togglePause(!1),this.enterFoyer(!1),this.host.say("All four seals restored. Fresh blood in the foyer!",{mood:"taunt",duration:3.5})}),(p=document.getElementById("set-bloom"))==null||p.addEventListener("change",_=>{this.state.updateSetting("bloom",_.target.checked)}),(g=document.getElementById("set-fmv"))==null||g.addEventListener("change",_=>{this.state.updateSetting("fmvOverlays",_.target.checked)}),(v=document.getElementById("set-subs"))==null||v.addEventListener("change",_=>{this.state.updateSetting("subtitles",_.target.checked)}),(m=document.getElementById("set-eye"))==null||m.addEventListener("change",_=>{this.state.updateSetting("eyeTracking",_.target.checked)}),(f=document.getElementById("set-touch-deck"))==null||f.addEventListener("change",_=>{this.state.updateSetting("touchDeck",_.target.value),this.touchPad.refreshVisibility()}),(S=document.getElementById("set-music"))==null||S.addEventListener("input",_=>{this.state.updateSetting("musicVolume",Number(_.target.value)),this.audio.applyVolumes()}),(b=document.getElementById("set-sfx"))==null||b.addEventListener("input",_=>{this.state.updateSetting("sfxVolume",Number(_.target.value)),this.audio.applyVolumes()}),window.addEventListener("keydown",_=>{_.defaultPrevented||_.code==="Escape"&&this.state.data.mode!=="title"&&!this.host.isFmvActive()&&(this.blitzModal.classList.contains("hidden")?this.resultModal.classList.contains("hidden")&&this.togglePause():this.blitzModal.classList.add("hidden"))})}_syncSettingsInputs(){const t=this.state.data.settings,e=(i,n,s)=>{const r=document.getElementById(i);r&&(r[n]=s)};e("set-bloom","checked",t.bloom),e("set-fmv","checked",t.fmvOverlays),e("set-subs","checked",t.subtitles),e("set-eye","checked",t.eyeTracking),e("set-touch-deck","value",t.touchDeck||"auto"),e("set-music","value",t.musicVolume),e("set-sfx","value",t.sfxVolume),document.querySelectorAll(".diff-btn").forEach(i=>{i.classList.toggle("active",i.dataset.diff===this.state.data.difficulty)})}_buildBlitzGrid(){const t=document.getElementById("blitz-grid");if(t){t.innerHTML="";for(const e of Se){const i=this.state.data.wingRanks[e.id],n=document.createElement("div");n.className="blitz-card",n.style.setProperty("--w-accent",e.accentHex),n.innerHTML=`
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
      `,n.querySelectorAll("button").forEach(s=>{s.addEventListener("click",()=>{this.audio.unlock(),this.blitzModal.classList.add("hidden"),this.resultModal.classList.add("hidden"),this.titleScreen.classList.add("hidden"),this.engine.paused=!1;const r=s.dataset.act;r==="full"?this.launchWingChase(e,{skipFmv:!1}):r==="chase"?this.launchWingChase(e,{skipFmv:!0}):r==="puzzle"?this.launchWingPuzzle(e,8,{skipFmv:!0}):r==="escape"&&this.launchWingEscape(e,{isFinal:!1})})}),t.appendChild(n)}}}_buildFoyerBar(){if(this.foyerBar&&(this.foyerBar.innerHTML="",Se.forEach((t,e)=>{const i=this.state.data.sealsBroken.includes(t.id),n=this.state.data.wingRanks[t.id],s=document.createElement("button");s.type="button",s.className=`wing-crest ${i?"cleared":""}`,s.style.setProperty("--w-accent",t.accentHex),s.innerHTML=`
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
      `,t.addEventListener("click",()=>this.launchAtticBoss()),this.foyerBar.appendChild(t)}}syncHud(){const t=this.state.data;this.hudScore&&(this.hudScore.textContent=t.score.toLocaleString()),this.hudCombo&&(this.hudCombo.textContent=t.combo>0?`×${t.multiplier} (${t.combo})`:"×1"),this.hudOdFill&&(this.hudOdFill.style.width=`${Math.round(t.overdrive)}%`),this.hudOdPct&&(this.hudOdPct.textContent=`${Math.round(t.overdrive)}%`),this.muteBtn&&(this.muteBtn.textContent=t.settings.muted?"♫ OFF":"♫ ON"),this.hudSeals&&(this.hudSeals.innerHTML=Se.map(e=>{const i=t.sealsBroken.includes(e.id);return`<div class="seal-pip ${i?"broken":""}" style="--seal-col:${e.accentHex}" title="${e.name}: ${i?"Seal Broken":"Active"}"><span>${e.roman}</span></div>`}).join("")),this.titleMeta&&(this.titleMeta.textContent=`HIGH SCORE ${t.highScore.toLocaleString()} · SEALS BROKEN ${t.sealsBroken.length}/${Se.length} · DIFFICULTY ${t.difficulty.toUpperCase()}`)}togglePause(t=null){const e=t===null?!this.engine.paused:t;this.engine.paused=e,this.pauseModal.classList.toggle("hidden",!e)}showTitle(){this.state.data.mode="title",this.topHud.classList.add("hidden"),this.foyerBar.classList.add("hidden"),this.resultModal.classList.add("hidden"),this.pauseModal.classList.add("hidden"),this.titleScreen.classList.remove("hidden"),this.host.skipFmv(),this.engine.paused=!1,this.engine.setMode(new Yo(this.engine,{isTitleBackdrop:!0})),this.syncHud()}async enterFoyer(t=!1){this.state.data.mode="foyer",this.state.data.activeWingId=null,this.titleScreen.classList.add("hidden"),this.resultModal.classList.add("hidden"),this.topHud.classList.remove("hidden"),this.foyerBar.classList.remove("hidden"),this._buildFoyerBar(),this.engine.audio.playMusic("foyer"),this.engine.setMode(new Yo(this.engine,{isTitleBackdrop:!1,onSelectWing:e=>this.launchWingChase(e,{skipFmv:!1}),onEnterFinalVault:()=>this.launchAtticBoss()})),t&&await this.host.playFmvBeat({videoUrl:"./assets/fmv/fmv_eye_portal.mp4",tag:"INVITATION VII · OPEN EYE",title:"WELCOME TO VORATH MANOR",subtitle:"Shatter all six Wing Seals, defeat Uncle Vorath in the Attic Showdown, and outrun the Hollow Reaper.",durationMs:2400,accent:"#FFD700"}),this.host.taunt("foyer",{cooldown:.5,mood:"intro",duration:4.8}),this.syncHud()}async launchWingChase(t,{skipFmv:e=!1}={}){this.state.data.mode="chase",this.state.data.activeWingId=t.id,this.titleScreen.classList.add("hidden"),this.foyerBar.classList.add("hidden"),this.resultModal.classList.add("hidden"),this.topHud.classList.remove("hidden"),e||await this.host.playFmvBeat({videoUrl:t.fmv,tag:`WING ${t.roman} · APPARITION VISION`,title:t.name,subtitle:t.introLine,durationMs:2200,accent:t.accentHex}),this.engine.setMode(new Lm(this.engine,t,{onComplete:i=>{this.launchWingPuzzle(t,i.bonusSeconds,{skipFmv:!0})}}))}async launchWingPuzzle(t,e=0,{skipFmv:i=!0}={}){this.state.data.mode="puzzle",this.state.data.activeWingId=t.id,this.titleScreen.classList.add("hidden"),this.foyerBar.classList.add("hidden"),this.resultModal.classList.add("hidden"),this.topHud.classList.remove("hidden"),i||await this.host.playFmvBeat({videoUrl:t.fmv,tag:`BOSS CHAMBER · WING ${t.roman}`,title:t.puzzleTitle,subtitle:t.subtitle,durationMs:2e3,accent:t.accentHex});const n=rg[t.id]||Vl;this.engine.setMode(new n(this.engine,t,{bonusSeconds:e,onWin:({wingScore:s})=>{this.state.recordWingClear(t.id,s),this._buildBlitzGrid(),this.showModal({tag:`SEAL ${t.roman} SHATTERED!`,title:`${t.name} CONQUERED`,rank:Qo(s,this.state.data.difficulty),body:"The lock splits wide — ALARM! The Hollow Reaper is loose in the hallway. Sprint to the Grand Eye Exit Portal!",stats:[{k:"WING SCORE",v:s.toLocaleString()},{k:"MAX STREAK",v:`×${this.state.data.multiplier} (${this.state.data.maxCombo})`},{k:"SEALS",v:`${this.state.data.sealsBroken.length}/${Se.length}`}],actions:[{label:"☠ RUN ESCAPE PHASE!",cls:"crimson-btn",fn:()=>this.launchWingEscape(t,{isFinal:!1})},{label:"RETURN TO FOYER",cls:"cyan-btn",fn:()=>this.enterFoyer(!1)}]})},onFail:({reason:s})=>{this.showModal({tag:`WING ${t.roman} · SEAL HELD`,title:"VORATH LAUGHS",rank:"C",body:s||"Time expired inside the chamber. Strike back immediately with full momentum!",stats:[{k:"TOTAL SCORE",v:this.state.data.score.toLocaleString()},{k:"SEALS",v:`${this.state.data.sealsBroken.length}/${Se.length}`}],actions:[{label:"↻ RETRY BOSS PUZZLE",cls:"gold-btn",fn:()=>this.launchWingPuzzle(t,6,{skipFmv:!0})},{label:"GRAND FOYER",cls:"cyan-btn",fn:()=>this.enterFoyer(!1)}]})}}))}async launchAtticBoss({skipFmv:t=!1}={}){this.state.data.mode="boss",this.titleScreen.classList.add("hidden"),this.foyerBar.classList.add("hidden"),this.resultModal.classList.add("hidden"),this.topHud.classList.remove("hidden"),t||await this.host.playFmvBeat({videoUrl:"./assets/fmv/fmv_attic_loomwheel.mp4",tag:"THE SEVENTH INVITATION · FINAL SANCTUM",title:"ATTIC BOSS SHOWDOWN",subtitle:"Shatter all three spinning 24K gold Astrolabe Rings orbiting Uncle Vorath’s Eye!",durationMs:2500,accent:"#FFD700"}),this.engine.setMode(new ag(this.engine,{onVictory:e=>{this.showModal({tag:"THE SEVENTH EYE SHATTERS!",title:"ATTIC BOSS DEFEATED",rank:"S+",body:"Uncle Vorath’s astrolabe rings explode across the dome — the entire manor is collapsing! Sprint through the FINAL GRAND ESCAPE!",stats:[{k:"BOSS SCORE",v:e.scoreEarned.toLocaleString()},{k:"ORB PARRIES",v:String(e.parries)}],actions:[{label:"☠ FINAL GRAND ESCAPE!",cls:"crimson-btn",fn:()=>this.launchWingEscape(Se[5]||Se[3],{isFinal:!0})},{label:"GRAND FOYER",cls:"cyan-btn",fn:()=>this.enterFoyer(!1)}]})},onFail:({reason:e})=>{this.showModal({tag:"ATTIC SHOWDOWN",title:"THE EYE ENDURES",rank:"B",body:e,stats:[{k:"TOTAL SCORE",v:this.state.data.score.toLocaleString()}],actions:[{label:"↻ REMATCH ATTIC BOSS",cls:"gold-btn",fn:()=>this.launchAtticBoss()},{label:"GRAND FOYER",cls:"cyan-btn",fn:()=>this.enterFoyer(!1)}]})}}))}launchWingEscape(t,{isFinal:e=!1}={}){this.state.data.mode="escape",this.state.data.activeWingId=t.id,this.state.data.isFinalEscape=e,this.titleScreen.classList.add("hidden"),this.foyerBar.classList.add("hidden"),this.resultModal.classList.add("hidden"),this.topHud.classList.remove("hidden"),this.engine.setMode(new Fm(this.engine,t,{isFinal:e,onEscaped:i=>{if(e&&!i.timedOut)this.showFinalVictory(i);else if(i.timedOut)this.showModal({tag:"CORRIDOR COLLAPSE",title:"SWALLOWED BY THE HALL",rank:"B",body:"The shifting labyrinth snapped shut before you reached the Eye Portal. Dash faster and use SPACE Prism Flash to blind the Reaper!",stats:[{k:"SHARDS",v:String(i.shardsCollected)},{k:"MIRRORS",v:String(i.gatesSmashed)},{k:"REAPER HITS",v:String(i.caughtCount)}],actions:[{label:"↻ RETRY ESCAPE",cls:"crimson-btn",fn:()=>this.launchWingEscape(t,{isFinal:e})},{label:"GRAND FOYER",cls:"gold-btn",fn:()=>this.enterFoyer(!1)}]});else{const n=this.state.allSealsBroken();this.showModal({tag:"PORTAL BREACH COMPLETE",title:"ESCAPED THE REAPER!",rank:i.caughtCount===0?"S+":"S",body:n?"ALL SIX SEALS ARE SHATTERED! The 7th Attic Eye Door above the grand staircase is open for the Boss Showdown!":`You dove back into the Grand Foyer with ${i.timeLeft.toFixed(1)}s left! Pick the next sealed wing.`,stats:[{k:"TIME LEFT",v:`${i.timeLeft.toFixed(1)}s`},{k:"SOUL SHARDS",v:String(i.shardsCollected)},{k:"MIRRORS SMASHED",v:String(i.gatesSmashed)},{k:"SEALS BROKEN",v:`${this.state.data.sealsBroken.length}/${Se.length}`}],actions:n?[{label:"◈ FACE ATTIC BOSS SHOWDOWN",cls:"gold-btn",fn:()=>this.launchAtticBoss()},{label:"GRAND FOYER",cls:"cyan-btn",fn:()=>this.enterFoyer(!1)}]:[{label:"◈ BACK TO GRAND FOYER",cls:"gold-btn",fn:()=>this.enterFoyer(!1)}]})}}}))}showFinalVictory(t){this.state.data.mode="victory",this.host.taunt("victory",{cooldown:0,mood:"clear",duration:6.5}),this.showModal({tag:"THE SEVENTH SEAT IS YOURS",title:"MASTER OF VORATH MANOR",rank:"S+",body:"Every seal shattered, every optical nightmare conquered, and the Hollow Reaper left howling behind the closing Eye.",stats:[{k:"FINAL SCORE",v:this.state.data.score.toLocaleString()},{k:"HIGH SCORE",v:this.state.data.highScore.toLocaleString()},{k:"MAX COMBO",v:String(this.state.data.maxCombo)},{k:"TIME LEFT",v:`${t.timeLeft.toFixed(1)}s`}],actions:[{label:"◈ PLAY AGAIN (GRAND FOYER)",cls:"gold-btn",fn:()=>this.enterFoyer(!1)},{label:"⚡ BLITZ ARCADE",cls:"cyan-btn",fn:()=>{this.resultModal.classList.add("hidden"),this.blitzModal.classList.remove("hidden")}}]})}showModal({tag:t,title:e,rank:i,body:n,stats:s=[],actions:r=[]}){document.getElementById("res-tag").textContent=t,document.getElementById("res-title").textContent=e,document.getElementById("res-rank").textContent=i,document.getElementById("res-body").textContent=n,document.getElementById("res-stats").innerHTML=s.map(l=>`<div class="ms-item"><span>${l.k}</span><strong>${l.v}</strong></div>`).join("");const o=document.getElementById("res-actions");o.innerHTML="";for(const l of r){const c=document.createElement("button");c.type="button",c.className=l.cls||"gold-btn",c.textContent=l.label,c.addEventListener("click",()=>{this.resultModal.classList.add("hidden"),l.fn()}),o.appendChild(c)}this.resultModal.classList.remove("hidden")}}new og;
