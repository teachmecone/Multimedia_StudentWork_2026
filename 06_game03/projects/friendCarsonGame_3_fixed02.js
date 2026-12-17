(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"friendCarsonGame_3_fixed02_atlas_1", frames: [[0,0,1212,864],[0,866,993,824]]}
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



(lib.Layer0 = function() {
	this.initialize(img.Layer0);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,3023,3208);


(lib.Layer2 = function() {
	this.initialize(ss["friendCarsonGame_3_fixed02_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.Layer2_1 = function() {
	this.initialize(ss["friendCarsonGame_3_fixed02_atlas_1"]);
	this.gotoAndStop(1);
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


(lib.StartScreen_btn = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("Find the unknow species\n\nSrange little cretures that like to be unnoticeable & gather little rocks in the wilderness.", "65px 'Arial'", "#FFFFCC");
	this.text.textAlign = "center";
	this.text.lineHeight = 75;
	this.text.lineWidth = 2413;
	this.text.parent = this;
	this.text.setTransform(974.15,102.15,0.7078,1.225);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("EiV9BT1MAAAinpMEr7AAAMAAACnp");
	this.shape.setTransform(959.825,536.475);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("EiV9BT1MAAAinpMEr7AAAMAAACnpg");
	this.shape_1.setTransform(959.825,536.475);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1,-1,1921.7,2330.3);


(lib.FinalBG_mc = function(mode,startPosition,loop,reversed) {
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
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("EiVuBUrMAAAipVMErdAAAMAAACpVg");
	this.shape.setTransform(0,0.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.FinalBG_mc, new cjs.Rectangle(-958.3,-541.8,1916.6999999999998,1083.6999999999998), null);


(lib.EndScreen_Btn = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("End Game", "75px 'Arial'", "#FFFFCC");
	this.text.textAlign = "center";
	this.text.lineHeight = 86;
	this.text.lineWidth = 988;
	this.text.parent = this;
	this.text.setTransform(495.85,2);

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,991.7,445.5);


(lib.Creatures_2psd = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.instance = new lib.Layer2();
	this.instance.setTransform(155,62);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(155,62,1212,864);


(lib.Creatures_1psd = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2_1
	this.instance = new lib.Layer2_1();
	this.instance.setTransform(421,197);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(421,197,993,824);


(lib.Creature_2 = function(mode,startPosition,loop,reversed) {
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
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AA0KXIkYgSQgzgEgbgEQgqgHgggOQg1gYg8hAQgtgxgggwQgWgHgOgQQgPgRgEgaQgEgUAEgVIgDgHQgchWAVhEQAJgbATgdQAJgOAcgmQBoiLBOicQhAhDgjhWQgTgwAGghQAEgVAPgPQAQgQAUAAQAegBAgAwQAkA3AWAJQArg8AZgaQApgtAsgUQA1gXCGABQB+ABA4glQAOgIAcgUQAYgPAUACQAaADARAZQAPAXABAeQABATgGAkQgFAkAAASQABAYALAsQAMAuABAWQACAigNAgIAMAdQA1gjA1ggQAVgMANgFQAUgIARADQAcAGAcAqQAdAqANAjQARAtgHAmQgEAYgOAaQgJARgTAdIhVB+QAqAZARAxQARAxgOAvQgNAugmAjQgkAigwAOQAJAYAaAaIAtAsQAYAZAIAdQAKAigQAXQgSAdg7AHQg+AGg/gLIgngHQgXgCgRADQgNACgUAJIgfAOQgfANgqACIgNAAQgYAAgmgDgAC9nlIAPACIAKACQAAgLACgJQgMAJgPAHg");
	this.shape.setTransform(64.4648,66.574);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Creature_2, new cjs.Rectangle(0,0,129,133.2), null);


(lib.Creature_1 = function(mode,startPosition,loop,reversed) {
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
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("Ak1TAQhMgQgbg/QgOghgBhBQgBhIgIgcQgGgUgNgaIgXgtQguhiABiIQAAhWAYifQAMhNAIglQAMhAARgxQAHgXAbhFQAXg4AJgkQAWhPgGhTQgFhUgghMIgcg9QgSglgIgYQgNglgHgzQgEgbgFg/QgGhNABgnQAFhdAmhVQAag5AngkQAugqA0gDQAxgCAtAhQAqAfAVAxQATArAFA4QAEApgEA9IBYAAQALgqgKg5QgCgOgWhWQggiDA3hAQAngtBEAEQBCAEAuAsQBOBKAFCXQABAdgCBeQgDBNAGAuQBKAVAmATQA7AdAdArQAXAiAJAyQAGAkAAA4QAAAygGAgQgHAtgUAfQgfAyhDAfQgsAUhUAUQAmAEAfAfQAcAcALApQAKAhAAAsQAAAdgGAzQgMB0gNBEIg2DuQgiCPAABhIgBBkQgDA6gWAkQgWAlgpATQgpAUgrgHQgKgBg4gRQgogMgaAFQgpAJglA4QgzBPgNAMQglAkg1AAQgRAAgTgEg");
	this.shape.setTransform(52.4247,122.0009);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Creature_1, new cjs.Rectangle(0,0,104.9,244), null);


(lib.Creature_2Btn = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Creature_2();
	this.instance.setTransform(64.5,66.5,1,1,0,0,0,64.5,66.5);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,129,133.2);


(lib.Creature_1btn = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Creature_1();
	this.instance.setTransform(52.4,122,1,1,0,0,0,52.4,122);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,104.9,244);


// stage content:
(lib.friendCarsonGame_3_fixed02 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [14,39,75];
	// timeline functions:
	this.frame_14 = function() {
		this.stop();
		
		timeFrame = 0;
		
		this.Creature_2.addEventListener("click", function() {
		
		    this.gotoAndStop(39);
		
		}.bind(this));
		
		
		this.addEventListener("tick", timer.bind(this));
		function timer()
		{
		  timeFrame++;
		  this.TimerText.text = "Time: " + Math.round(timeFrame/12) + " sec";
		}
	}
	this.frame_39 = function() {
		this.stop();
		
		
		this.Creature_1.addEventListener("click", function() {
		
		    this.gotoAndStop(75);
		
		}.bind(this));
	}
	this.frame_75 = function() {
		this.FinishText.text = "You finshed in " + timeFrame + " sec";
		this.stop();
		
		this.EndGame.cursor = "pointer";
		
		this.EndGame.addEventListener("click", restartGame.bind(this));
		
		function restartGame() {
		    this.gotoAndStop(0);
		}
		
		this.Final.addEventListener("click", resetGame.bind(this))
		
		function resetGame()
		{
			window.location.reload(true);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(25).call(this.frame_39).wait(36).call(this.frame_75).wait(11));

	// Actions
	this.FinishText = new cjs.Text("You Finished in 0 Sec", "48px 'Arial'", "#FFFFCC");
	this.FinishText.name = "FinishText";
	this.FinishText.lineHeight = 56;
	this.FinishText.lineWidth = 457;
	this.FinishText.parent = this;
	this.FinishText.setTransform(736.05,544.85);
	this.FinishText._off = true;

	this.timeline.addTween(cjs.Tween.get(this.FinishText).wait(75).to({_off:false},0).wait(11));

	// ItemsGraphics
	this.instance = new lib.Creatures_2psd("synched",0);
	this.instance.setTransform(376.2,491.7,0.3897,0.3897,0,0,0,761,494.1);

	this.instance_1 = new lib.Creatures_1psd("synched",0);
	this.instance_1.setTransform(195.65,506.25,0.423,0.423,0,0,0,917.5,609.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance}]},14).to({state:[{t:this.instance_1}]},25).to({state:[]},36).to({state:[]},1).wait(10));

	// ItemsButtons
	this.Creature_2 = new lib.Creatures_2psd();
	this.Creature_2.name = "Creature_2";
	this.Creature_2.setTransform(1156.7,955.55,0.2626,0.2626,0,0,0,761,494.1);
	new cjs.ButtonHelper(this.Creature_2, 0, 1, 1);

	this.Creature_2_1 = new lib.Creature_1btn();
	this.Creature_2_1.name = "Creature_2_1";
	this.Creature_2_1.setTransform(1049.95,958,1,1,0,0,0,52.4,122);
	new cjs.ButtonHelper(this.Creature_2_1, 0, 1, 2, false, new lib.Creature_1btn(), 3);

	this.Creature_1 = new lib.Creatures_1psd();
	this.Creature_1.name = "Creature_1";
	this.Creature_1.setTransform(1326.85,711.45,0.1987,0.1987,0,0,0,917.6,609.1);
	new cjs.ButtonHelper(this.Creature_1, 0, 1, 1);

	this.Creature_1_1 = new lib.Creature_2Btn();
	this.Creature_1_1.name = "Creature_1_1";
	this.Creature_1_1.setTransform(1361,711.4,1,1,0,0,0,64.5,66.5);
	new cjs.ButtonHelper(this.Creature_1_1, 0, 1, 2, false, new lib.Creature_2Btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.Creature_2_1},{t:this.Creature_2}]},14).to({state:[{t:this.Creature_1_1},{t:this.Creature_1}]},25).to({state:[]},36).to({state:[]},1).wait(10));

	// UI
	this.TimerText = new cjs.Text("Time: 0 Sec", "48px 'Arial'");
	this.TimerText.name = "TimerText";
	this.TimerText.textAlign = "center";
	this.TimerText.lineHeight = 56;
	this.TimerText.lineWidth = 370;
	this.TimerText.parent = this;
	this.TimerText.setTransform(226.8,724.55);

	this.text = new cjs.Text("Find:", "65px 'Arial'");
	this.text.textAlign = "center";
	this.text.lineHeight = 75;
	this.text.lineWidth = 345;
	this.text.parent = this;
	this.text.setTransform(232.7,119.05);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.text},{t:this.TimerText}]},14).to({state:[]},61).to({state:[]},1).wait(10));

	// Mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_14 = new cjs.Graphics().p("EhzTBUTIAAgJMAAAiocMDmnAAAMAAAColg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:null,x:0,y:0}).wait(14).to({graphics:mask_graphics_14,x:1194.25,y:540.475}).wait(61).to({graphics:null,x:0,y:0}).wait(11));

	// Image
	this.instance_2 = new lib.Layer0();
	this.instance_2.setTransform(455.95,0,0.4883,0.4883);
	this.instance_2._off = true;

	var maskedShapeInstanceList = [this.instance_2];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(14).to({_off:false},0).to({_off:true},61).wait(11));

	// Start
	this.Start = new lib.StartScreen_btn();
	this.Start.name = "Start";
	this.Start.setTransform(962.85,1164.4,1,1,0,0,0,959.8,1164.4);
	new cjs.ButtonHelper(this.Start, 0, 1, 1);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("ECV+gAdIAAA7Mkr7AAAIAAg7");
	this.shape.setTransform(962.875,1076);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("EiV9AAeIAAg7MEr7AAAIAAA7g");
	this.shape_1.setTransform(962.875,1076);

	var maskedShapeInstanceList = [this.Start,this.shape,this.shape_1];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.Start}]}).to({state:[]},14).wait(72));

	// End
	this.Final = new lib.FinalBG_mc();
	this.Final.name = "Final";
	this.Final.setTransform(960.35,541.9);

	this.EndGame = new lib.EndScreen_Btn();
	this.EndGame.name = "EndGame";
	this.EndGame.setTransform(961.9,510.05,1,1,0,0,0,495.9,222.8);
	new cjs.ButtonHelper(this.EndGame, 0, 1, 1);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(1,1,1).p("EiVvhUqMErfAAAMAAACpVMkrfAAAg");
	this.shape_2.setTransform(960.35,541.925);

	var maskedShapeInstanceList = [this.Final,this.EndGame,this.shape_2];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_2},{t:this.EndGame},{t:this.Final}]},75).wait(11));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(945.7,539,986.5,1790.3000000000002);
// library properties:
lib.properties = {
	id: '9E90350B39787C46A4EAF38C8F08B712',
	width: 1920,
	height: 1080,
	fps: 12,
	color: "#FFFFCC",
	opacity: 1.00,
	manifest: [
		{src:"images/Layer0.jpg?1797431429670", id:"Layer0"},
		{src:"images/friendCarsonGame_3_fixed02_atlas_1.png?1797431429631", id:"friendCarsonGame_3_fixed02_atlas_1"}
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
an.compositions['9E90350B39787C46A4EAF38C8F08B712'] = {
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