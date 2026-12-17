(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"lefavimegan_7959_1334314_LeFavi_SimpleGameLab_atlas_1", frames: [[0,1002,1024,768],[1002,0,393,408],[1002,410,393,408],[1026,820,393,408],[1397,0,393,408],[1397,410,393,408],[1026,1230,393,408],[0,0,1000,1000]]}
];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.bg2 = function() {
	this.initialize(ss["lefavimegan_7959_1334314_LeFavi_SimpleGameLab_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.flower1 = function() {
	this.initialize(ss["lefavimegan_7959_1334314_LeFavi_SimpleGameLab_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.flower2 = function() {
	this.initialize(ss["lefavimegan_7959_1334314_LeFavi_SimpleGameLab_atlas_1"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.flower3 = function() {
	this.initialize(ss["lefavimegan_7959_1334314_LeFavi_SimpleGameLab_atlas_1"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.flower4 = function() {
	this.initialize(ss["lefavimegan_7959_1334314_LeFavi_SimpleGameLab_atlas_1"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.flower5 = function() {
	this.initialize(ss["lefavimegan_7959_1334314_LeFavi_SimpleGameLab_atlas_1"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.flower6 = function() {
	this.initialize(ss["lefavimegan_7959_1334314_LeFavi_SimpleGameLab_atlas_1"]);
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.flowersbloomed = function() {
	this.initialize(ss["lefavimegan_7959_1334314_LeFavi_SimpleGameLab_atlas_1"]);
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();
// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.Stop_btn = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("STOP", "48px 'Arial'", "#FFFFFF");
	this.text.textAlign = "center";
	this.text.lineHeight = 56;
	this.text.lineWidth = 190;
	this.text.parent = this;
	this.text.setTransform(100.2,6.65);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#666699").ss(1,1,1).p("Av5l/IfzAAIAAL/I/zAAg");
	this.shape.setTransform(101.775,38.35);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#EC7F65").s().p("Av5F/IAAr+IfzAAIAAL+g");
	this.shape_1.setTransform(101.775,38.35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1,-1,205.6,78.7);


(lib.Start_btn = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("START", "48px 'Arial'", "#FFFFFF");
	this.text.textAlign = "center";
	this.text.lineHeight = 56;
	this.text.lineWidth = 190;
	this.text.parent = this;
	this.text.setTransform(100.2,6.65);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#666699").ss(1,1,1).p("Av5l/IfzAAIAAL/I/zAAg");
	this.shape.setTransform(101.775,38.35);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#51FA75").s().p("Av5F/IAAr+IfzAAIAAL+g");
	this.shape_1.setTransform(101.775,38.35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1,-1,205.6,78.7);


(lib.flower6_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.flower6();
	this.instance.setTransform(0,0,0.5812,0.5812);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.flower6_1, new cjs.Rectangle(0,0,228.4,237.1), null);


(lib.flower5_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.flower5();
	this.instance.setTransform(0,0,0.5266,0.5266);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.flower5_1, new cjs.Rectangle(0,0,207,214.9), null);


(lib.flower4_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.flower4();
	this.instance.setTransform(0,0,0.389,0.389);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.flower4_1, new cjs.Rectangle(0,0,152.9,158.7), null);


(lib.flower3_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.flower3();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.flower3_1, new cjs.Rectangle(0,0,393,408), null);


(lib.flower2_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.flower2();
	this.instance.setTransform(0,0,0.2215,0.2215);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.flower2_1, new cjs.Rectangle(0,0,87.1,90.4), null);


(lib.flower1_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.flower1();
	this.instance.setTransform(0,0,0.2189,0.2189);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.flower1_1, new cjs.Rectangle(0,0,86,89.3), null);


(lib.ObjectPoppedAnim_mc = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
		
		this.PoppedObjectButton.addEventListener("click", fl_ClickToGoToAndPlayFromFrame.bind(this));
		
		function fl_ClickToGoToAndPlayFromFrame()
		{
			this.play();
		}
	}
	this.frame_16 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(16).call(this.frame_16).wait(1));

	// Layer_1
	this.PoppedObjectButton = new lib.flower1_1();
	this.PoppedObjectButton.name = "PoppedObjectButton";
	this.PoppedObjectButton.setTransform(53.65,58.15,1.7664,1.7664,0,0,0,53.6,53.6);
	new cjs.ButtonHelper(this.PoppedObjectButton, 0, 1, 1);

	this.instance = new lib.flower2_1();
	this.instance.setTransform(28.3,30.85,1.9104,1.9104,0,0,0,37.6,39.1);

	this.instance_1 = new lib.flower3_1();
	this.instance_1.setTransform(39.85,36.1,0.5662,0.5662,0,0,0,196.6,204);

	this.instance_2 = new lib.flower4_1();
	this.instance_2.setTransform(40.45,40.6,1.656,1.656,0,0,0,76.4,79.4);

	this.instance_3 = new lib.flower5_1();
	this.instance_3.setTransform(40.6,55.15,1.5682,1.5682,0,0,0,103.4,107.2);

	this.instance_4 = new lib.flower6_1();
	this.instance_4.setTransform(37.3,55.2,1.4226,1.4226,0,0,0,114.2,118.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.PoppedObjectButton}]}).to({state:[{t:this.instance}]},2).to({state:[{t:this.instance_1}]},3).to({state:[{t:this.instance_2}]},4).to({state:[{t:this.instance_3}]},3).to({state:[{t:this.instance_4}]},2).to({state:[]},2).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-125.1,-113.4,328.1,337.4);


(lib.PopObject_mc = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.PopButton = new lib.ObjectPoppedAnim_mc();
	this.PopButton.name = "PopButton";
	this.PopButton.setTransform(53.8,53.8,1,1,0,0,0,53.8,53.8);

	this.timeline.addTween(cjs.Tween.get(this.PopButton).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.PopObject_mc, new cjs.Rectangle(-41,-36.5,151.9,157.7), null);


(lib.SpawnedObject = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.PoppingAnim = new lib.PopObject_mc();
	this.PoppingAnim.name = "PoppingAnim";
	this.PoppingAnim.setTransform(-38.7,809.65);

	this.timeline.addTween(cjs.Tween.get(this.PoppingAnim).wait(1).to({regX:38.9,regY:55.3,x:8.25,y:855.65},0).wait(1).to({x:16.3,y:846.4},0).wait(1).to({x:24.35,y:837.1},0).wait(1).to({x:32.35,y:827.85},0).wait(1).to({x:40.35,y:818.55},0).wait(1).to({x:48.4,y:809.3},0).wait(1).to({x:56.45,y:800},0).wait(1).to({x:64.45,y:790.75},0).wait(1).to({x:72.5,y:781.45},0).wait(1).to({x:80.55,y:772.2},0).wait(1).to({x:88.6,y:762.9},0).wait(1).to({x:96.6,y:753.65},0).wait(1).to({x:104.65,y:744.35},0).wait(1).to({x:112.7,y:735.1},0).wait(1).to({x:120.75,y:725.85},0).wait(1).to({x:122.4,y:711.55},0).wait(1).to({x:123.25,y:697.25},0).wait(1).to({x:123.3,y:682.9},0).wait(1).to({x:122.55,y:668.55},0).wait(1).to({x:121.05,y:654.25},0).wait(1).to({x:118.75,y:640.05},0).wait(1).to({x:115.8,y:626.05},0).wait(1).to({x:112.15,y:612.15},0).wait(1).to({x:107.9,y:598.4},0).wait(1).to({x:103,y:584.9},0).wait(1).to({x:97.6,y:571.6},0).wait(1).to({x:91.65,y:558.55},0).wait(1).to({x:85.25,y:545.7},0).wait(1).to({x:78.45,y:533.05},0).wait(1).to({x:71.2,y:520.65},0).wait(1).to({x:63.6,y:508.45},0).wait(1).to({x:55.7,y:496.5},0).wait(1).to({x:47.45,y:484.75},0).wait(1).to({x:45.7,y:470.35},0).wait(1).to({x:48.8,y:456.1},0).wait(1).to({x:53.3,y:442.25},0).wait(1).to({x:59.3,y:429},0).wait(1).to({x:66.2,y:416.1},0).wait(1).to({x:73.2,y:403.3},0).wait(1).to({x:80.3,y:390.55},0).wait(1).to({x:87.45,y:377.85},0).wait(1).to({x:94.7,y:365.2},0).wait(1).to({x:102.05,y:352.6},0).wait(1).to({x:109.55,y:340.1},0).wait(1).to({x:119,y:329.7},0).wait(1).to({x:130.95,y:321.35},0).wait(1).to({x:141.2,y:310.95},0).wait(1).to({x:149,y:298.7},0).wait(1).to({x:153.25,y:284.8},0).wait(1).to({x:156.25,y:270.5},0).wait(1).to({x:159.1,y:256.2},0).wait(1).to({x:161.75,y:241.85},0).wait(1).to({x:157.8,y:229.15},0).wait(1).to({x:151.8,y:216.4},0).wait(1).to({x:150.65,y:201.9},0).wait(1).to({x:150.7,y:187.3},0).wait(1).to({x:146.25,y:173.5},0).wait(1).to({x:140.95,y:159.9},0).wait(1).to({x:135.4,y:146.45},0).wait(1).to({x:129.7,y:133},0).wait(1).to({x:123.95,y:119.6},0).wait(1).to({x:118.05,y:106.25},0).wait(1).to({x:112.15,y:92.9},0).wait(1).to({x:106.2,y:79.6},0).wait(1).to({x:100.15,y:66.3},0).wait(1).to({x:94.1,y:53.1},0).wait(1).to({x:88,y:39.85},0).wait(1).to({x:81.85,y:26.6},0).wait(1).to({x:75.7,y:13.4},0).wait(1).to({x:69.45,y:0.2},0).wait(1).to({x:63.1,y:-12.95},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-79.7,-104.8,313.5,1035.7);


// stage content:
(lib.lefavimegan_7959_1334314_LeFavi_SimpleGameLab = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0,1];
	// timeline functions:
	this.frame_0 = function() {
		this.stop();
		
		this.StartGame.addEventListener("click", fl_ClickToGoToAndStopAtFrame.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame()
		{
			this.gotoAndStop(1);
		}
	}
	this.frame_1 = function() {
		this.stop();
		
		var root = this; 
		var currentFrame = 0;
		var nextSpawnTime = 0;
		var spawnTime = 32;
		var clickCount = 0;
		
		var maxFrames = 900; 
		
		root.countDisplay.text = clickCount;
		root.timerDisplay.text = "30"; 
		
		root.addEventListener("tick", spawnTimer);
		
		function spawnTimer() {
		    currentFrame++;
		    
		    var secondsLeft = Math.ceil((maxFrames - currentFrame) / 30); 
		    root.timerDisplay.text = secondsLeft;
		    
		    if (currentFrame > nextSpawnTime) {
		        spawnObject();
		        nextSpawnTime = currentFrame + spawnTime;
		    } else if (currentFrame > maxFrames) {
		        root.removeEventListener("tick", spawnTimer); 
		        window.location.reload();
		    }
		}
		
		function spawnObject() {
		    var newObject = new lib.SpawnedObject();
		    root.addChild(newObject);
		    
		
		    var padding = 50; 
		    
		    newObject.y = -20;
		    newObject.x = padding + (Math.random() * (1024 - (padding * 2)));
		    
		    if(newObject.PoppingAnim && newObject.PoppingAnim.PopButton) {
		        newObject.PoppingAnim.PopButton.gotoAndStop(0);
		    }
		    
		    newObject.addEventListener("click", fl_MouseClickHandler);
		}
		
		function fl_MouseClickHandler(e) {
		    clickCount++;
		    root.countDisplay.text = clickCount;
		    
		    var clickedObject = e.currentTarget;
		    clickedObject.removeEventListener("click", fl_MouseClickHandler);
		}
		
		root.StopGame.addEventListener("click", fl_ClickToGoToAndStopAtFrame_3);
		
		function fl_ClickToGoToAndStopAtFrame_3() {
		    root.removeEventListener("tick", spawnTimer);
		    window.location.reload();
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1).call(this.frame_1).wait(1));

	// Layer_5
	this.timerDisplay = new cjs.Text("0", "48px 'Arial'", "#FFFFFF");
	this.timerDisplay.name = "timerDisplay";
	this.timerDisplay.textAlign = "center";
	this.timerDisplay.lineHeight = 56;
	this.timerDisplay.lineWidth = 32;
	this.timerDisplay.parent = this;
	this.timerDisplay.setTransform(104.65,46.25);

	this.timeline.addTween(cjs.Tween.get(this.timerDisplay).wait(2));

	// buttons
	this.StartGame = new lib.Start_btn();
	this.StartGame.name = "StartGame";
	this.StartGame.setTransform(897.85,0,0.6199,0.776,0,0,0,0.1,0);
	new cjs.ButtonHelper(this.StartGame, 0, 1, 1);

	this.StopGame = new lib.Stop_btn();
	this.StopGame.name = "StopGame";
	this.StopGame.setTransform(897.3,0.1,0.6226,0.7737,0,0,0,0,0.1);
	new cjs.ButtonHelper(this.StopGame, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.StartGame}]}).to({state:[{t:this.StopGame}]},1).wait(1));

	// Layer_1
	this.countDisplay = new cjs.Text("0", "48px 'Arial'", "#FFFFFF");
	this.countDisplay.name = "countDisplay";
	this.countDisplay.textAlign = "center";
	this.countDisplay.lineHeight = 56;
	this.countDisplay.lineWidth = 59;
	this.countDisplay.parent = this;
	this.countDisplay.setTransform(515.1443,116.55,0.5762,0.557);

	this.timeline.addTween(cjs.Tween.get(this.countDisplay).wait(2));

	// Layer_3
	this.instance = new lib.flowersbloomed();
	this.instance.setTransform(418,0,0.1839,0.1839);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2));

	// Layer_4
	this.instance_1 = new lib.bg2();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(2));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(512,383,513,385);
// library properties:
lib.properties = {
	id: '53DEE3A30FC5104CB203B2BA183A51DA',
	width: 1024,
	height: 768,
	fps: 24,
	color: "#33CCFF",
	opacity: 1.00,
	manifest: [
		{src:"images/lefavimegan_7959_1334314_LeFavi_SimpleGameLab_atlas_1.png?1797429702952", id:"lefavimegan_7959_1334314_LeFavi_SimpleGameLab_atlas_1"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['53DEE3A30FC5104CB203B2BA183A51DA'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;