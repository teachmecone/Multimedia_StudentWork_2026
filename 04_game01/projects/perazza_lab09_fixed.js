(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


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


(lib.PoppedAni_mc = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AJhAAQAAFpiyD/QiyEAj9AAQj8AAiykAQiyj/AAlpQAAloCykAQCyj/D8AAQD9AACyD/QCyEAAAFog");
	this.shape.setTransform(60.9,87.2);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#6600CC").s().p("AmuJpQiykAAAlpQAAloCyj/QCykAD8AAQD8AACyEAQCzD/AAFoQAAFpizEAQiyD/j8AAQj8AAiyj/g");
	this.shape_1.setTransform(60.9,87.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.PoppedAni_mc, new cjs.Rectangle(-1,-1,123.8,176.4), null);


(lib.Popbutton_btn = function(mode,startPosition,loop,reversed) {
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
	this.buttonpop = new lib.PoppedAni_mc();
	this.buttonpop.name = "buttonpop";
	this.buttonpop.setTransform(60.9,87.2,1,1,0,0,0,60.9,87.2);

	this.timeline.addTween(cjs.Tween.get(this.buttonpop).wait(1).to({regX:60.8,scaleX:1.3292,scaleY:1.2288,x:60.8},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-20.6,-20.5,163.2,215.5);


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

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
		
		this.Popbutton.addEventListener("click", fl_ClickToGoAndStopFromFrame.bind(this));
		
		function fl_ClickToGoAndStopFromFrame() {
		    this.play();
		}
	}
	this.frame_8 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(8).call(this.frame_8).wait(1));

	// Layer_1
	this.Popbutton = new lib.Popbutton_btn();
	this.Popbutton.name = "Popbutton";
	this.Popbutton.setTransform(60.9,87.2,1,1,0,0,0,60.9,87.2);
	new cjs.ButtonHelper(this.Popbutton, 0, 1, 1);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AJ0rqQBMA8BDBfQCyEAAAFoQAAFpiyD/Qh6CvidA4Ai8NPQhIAZhPAAQj9AAiykAQiyj/AAlpQAAloCykAQCyj/D9AAQCeAACBBk");
	this.shape.setTransform(94.925,87.2);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#6600CC").s().p("AHsrqICIAAQBMA8BDBgQCyD/AAFoQAAFpiyEAQh6CvidA3gAsCJpQiykAAAlpQAAloCyj/QCykAD9AAQCeAACBBlIiIAAIAAZRQhIAZhPAAQj9AAiyj/g");
	this.shape_1.setTransform(94.925,87.2);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(1,1,1).p("AJ0xTQBMA7BDBgQCyD/AAFpQAAFoiyEAQh6CvidA3AusjUQgIhIAAhNQAAlpCyj/QCykAD9AAQCeAACBBlACDS5QhIAZhOAAQgvAAgtgJ");
	this.shape_2.setTransform(94.925,123.375);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#6600CC").s().p("Ap6PSQiMjJgekLILwAAIAAK7QgdAKgeAGQgtAJgvAAQj9AAiykAgAHsxTICIAAQBMA7BDBgQCyD/AAFpQAAFoiyEAQh6CvidA3gAusjUQgIhIAAhNQAAlpCyj/QCykAD9AAQCeAACBBlIiIAAIAAOYg");
	this.shape_3.setTransform(94.925,123.375);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#000000").ss(1,1,1).p("ASQxTQBNA7BCBgQCzD/AAFpQAAFoizEAQh6CvidA3AjbvgQCvjxD0AAQCeAACCBlAmQjUQgCgUgCgUAKgS5QhIAZhQAAQgvAAgtgJA3Mj8QgFg1AAg4QAAlpCyj/QAGgIAFgH");
	this.shape_4.setTransform(40.9,123.375);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#6600CC").s().p("AhePSQiMjJgekLILvAAIAAK7QgdAKgeAGQgtAJgvAAQj9AAixkAgAQIxTICIAAQBNA7BCBgQCyD/AAFpQAAFoiyEAQh6CvidA3gAmQjUIgEgoILzAAIAAAogA3Mj8QgFg1AAg4QAAlpCyj/IALgPII8AAIAALkgAjbvgQCvjxD0AAQCeAACBBlIiIAAIAACMg");
	this.shape_5.setTransform(40.9,123.375);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#6600CC").s().p("AhYWKIgPgFIgMgIIgLgHIgHgHIgFgIIgFgHIgDgIIgCgHIAAgIIAAgHIgCgIIACgHIAAgIIACgHIADgIIADgHIAHgIIAFgHIAHgIIANgHIAKgFIAKgDIASgBIAAgBIARADIAPAEIANAIIAKAHIAEAIIAGAIIAEAHIACAIIADAHIACAIIAAAHIAAAIIAAAHIgCAIIAAAHIgFAIIgCAHIgFAIIgFAHIgKAIIgKAHIgKAFIgLACIgQADIgSgDgAd2REIgQgEIgLgIIgKgHIgIgIIgFgHIgFgIIgDgHIgCgIIAAgHIAAgIIgCgHIACgIIAAgHIACgIIADgHIADgIIAHgHIAFgIIAHgHIANgHIAKgGIAKgCIASgBIAAgCIARAEIAPAEIANAIIAKAHIAEAIIAGAHIAEAIIADAHIADAIIACAHIAAAIIAAAHIAAAIIgCAHIAAAIIgGAHIgCAIIgFAHIgFAIIgKAHIgKAHIgKAGIgKACIgSADIgRgEgAJNQwIgPgFIgMgIIgKgHIgIgHIgFgIIgEgHIgDgIIgDgHIAAgIIAAgHIgCgIIACgHIAAgIIADgHIADgIIACgHIAHgIIAGgHIAHgIIANgHIAKgFIAJgDIASgBIAAgBIASADIAPAEIAMAIIAKAHIAFAIIAFAIIAFAHIACAIIADAHIADAIIAAAHIAAAIIAAAHIgDAIIAAAHIgFAIIgDAHIgEAIIgGAHIgKAIIgKAHIgKAFIgJACIgSADIgSgDgAz2NDIgOgFIgNgIIgKgHIgIgHIgEgIIgGgHIgCgIIgCgHIAAgIIAAgHIgDgIIADgHIAAgIIACgHIACgIIADgHIAHgIIAGgHIAHgIIANgHIAJgFIAKgDIASgBIAAgBIARADIAQAEIAMAIIAKAHIAFAIIAFAIIAFAHIACAIIADAHIADAIIAAAHIAAAIIAAAHIgDAIIAAAHIgFAIIgCAHIgGAIIgEAHIgKAIIgLAHIgKAFIgKACIgRADIgSgDgAB7KcIgQgEIgMgIIgKgIIgIgHIgEgIIgFgHIgDgIIgCgHIAAgIIAAgHIgDgIIADgHIAAgIIADgHIACgIIACgHIAIgIIAFgHIAIgIIAMgHIAKgFIAKgCQAJAAAIgCIAAgBIASADIAPAFIAMAIIAKAHIAGAHIAEAIIAGAHIACAIIACAHIADAIIAAAHIAAAIIAAAHIgDAIIAAAHIgEAIIgDAHIgFAIIgGAHIgKAIIgKAHIgKAFIgJACIgSADIgRgDgAnUBZIgOgFIgNgHIgKgIIgIgHIgEgIIgGgHIgCgIIgCgHIAAgIIAAgHIgDgIIADgHIAAgHIACgHIACgIIADgHIAHgIIAFgHIAIgIIANgHIAJgFIAKgDIASgBIAAgBIARADIAPAFIANAHIAKAIIAFAHIAFAIIAFAHIACAIIADAHIACAHIAAAHIAAAIIAAAHIgCAIIAAAHIgFAIIgCAHIgGAIIgEAHIgKAIIgLAHIgKAFIgKACIgRADIgSgDgAMImGIgPgEIgNgIIgKgIIgHgHIgGgHIgEgIIgDgHIgCgIIAAgHIAAgIIgDgHIADgIIAAgHIACgIIADgHIACgIIAIgHIAEgIIAIgHIANgIIAKgFIAKgCIARgBIAAgCIASAEIAOAEIANAIIAKAHIAFAHIAFAIIAFAIIADAHIACAIIACAHIAAAIIAAAHIAAAIIgCAHIAAAIIgFAHIgDAIIgEAHIgFAIIgKAHIgLAHIgJAFIgKADIgSACIgRgDgEggxgIPIgOgEIgNgIIgKgHIgIgIIgEgHIgGgIIgCgHIgCgIIAAgHIAAgIIgDgHIADgIIAAgHIACgIIACgHIADgIIAHgHIAFgIIAIgHIAMgHIAKgGIAKgCIASgBIAAgCIARAEIAPAEIANAIIAKAHIAFAIIAFAHIAFAIIACAHIADAIIACAHIAAAIIAAAHIAAAIIgCAHIAAAIIgFAHIgCAIIgGAHIgEAIIgKAHIgLAHIgKAGIgKACIgRACIgSgDgA5jt9IgQgFIgMgHIgKgIIgHgHIgGgIIgEgHIgDgIIgDgHIAAgIIAAgHIgCgIIACgHIAAgIIADgHIADgIIACgHIAIgIIAEgHIAIgIIANgHIAKgFIAKgDIARgBIAAgBIASADIAOAFIANAHIAKAIIAFAHIAFAIIAFAHIADAIIACAHIACAIIAAAHIAAAIIAAAHIgCAIIAAAHIgFAIIgDAHIgEAIIgGAHIgJAIIgLAHIgJAFIgLACIgRADIgRgDgEAgRgQDIgPgEIgMgIIgKgIIgIgHIgFgHIgFgIIgCgHIgDgIIAAgHIAAgIIgCgHIACgIIAAgHIADgIIACgHIACgIIAIgHIAFgIIAHgHIAOgIIAJgFIAKgCQAJAAAJgCIAAgBIARADIAPAFIANAIIAKAHIAFAHIAEAIIAGAHIACAIIACAHIADAIIAAAHIAAAIIAAAHIgDAIIAAAHIgEAIIgDAHIgFAIIgFAHIgKAIIgLAHIgJAFIgKACIgRADIgSgDgAnQzvIgQgEIgLgIIgKgIIgIgHIgGgIIgEgHIgDgIIgDgHIAAgIIAAgHIgCgIIACgHIABgIIACgHIADgIIACgHIAIgIIAFgHIAHgIIANgHIAKgFIAKgCIASgCIAAgBIARADIAPAFIAMAHIALAIIAEAHIAFAIIAGAHIACAIIACAHIADAIIAAAHIAAAIIgBAHIgCAIIAAAHIgFAIIgDAHIgEAIIgGAHIgJAIIgKAHIgKAFIgKACIgSADIgRgDg");
	this.shape_6.setTransform(78.75,134.175);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.Popbutton}]}).to({state:[{t:this.shape_1},{t:this.shape}]},2).to({state:[{t:this.shape_3},{t:this.shape_2}]},2).to({state:[{t:this.shape_5},{t:this.shape_4}]},2).to({state:[{t:this.shape_6}]},1).to({state:[]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-137.2,-20.9,432,297.2);


(lib.PoppedObjectAni_mc = function(mode,startPosition,loop,reversed) {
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
	this.purpleBalloon = new lib.PopObject_mc();
	this.purpleBalloon.name = "purpleBalloon";
	this.purpleBalloon.setTransform(-57.25,-90.1);

	this.timeline.addTween(cjs.Tween.get(this.purpleBalloon).wait(1).to({regX:78.8,regY:127.8,x:42,y:22},0).wait(1).to({x:61.8,y:5.45},0).wait(1).to({x:80.8,y:-12},0).wait(1).to({x:98.9,y:-30.45},0).wait(1).to({x:115.75,y:-50},0).wait(1).to({x:131,y:-70.8},0).wait(1).to({x:144.3,y:-92.9},0).wait(1).to({x:155.05,y:-116.4},0).wait(1).to({x:162.65,y:-141},0).wait(1).to({x:166.55,y:-166.5},0).wait(1).to({x:166.35,y:-192.3},0).wait(1).to({x:162.15,y:-217.75},0).wait(1).to({x:154.25,y:-242.3},0).wait(1).to({x:143.25,y:-265.65},0).wait(1).to({x:129.8,y:-287.7},0).wait(1).to({x:112,y:-281.6},0).wait(1).to({x:93.3,y:-279.65},0).wait(1).to({x:74.5,y:-280.3},0).wait(1).to({x:55.85,y:-283.1},0).wait(1).to({x:37.6,y:-287.95},0).wait(1).to({x:20,y:-294.75},0).wait(1).to({x:3.3,y:-303.45},0).wait(1).to({x:-12.35,y:-313.95},0).wait(1).to({x:-26.75,y:-326.15},0).wait(1).to({x:-39.7,y:-339.9},0).wait(1).to({x:-51.1,y:-354.9},0).wait(1).to({x:-60.95,y:-370.95},0).wait(1).to({x:-69.25,y:-387.9},0).wait(1).to({x:-76.1,y:-405.5},0).wait(1).to({x:-81.55,y:-423.55},0).wait(1).to({x:-85.8,y:-441.95},0).wait(1).to({x:-88.85,y:-460.55},0).wait(1).to({x:-90.9,y:-479.3},0).wait(1).to({x:-92.05,y:-498.1},0).wait(1).to({x:-86.3,y:-513.9},0).wait(1).to({x:-70.45,y:-524.2},0).wait(1).to({x:-54.35,y:-533.95},0).wait(1).to({x:-37.9,y:-543.25},0).wait(1).to({x:-21.1,y:-551.8},0).wait(1).to({x:-3.65,y:-558.95},0).wait(1).to({x:14.9,y:-561.5},0).wait(1).to({x:33.75,y:-562.4},0).wait(1).to({x:52.5,y:-564.6},0).wait(1).to({x:70.95,y:-568.5},0).wait(1).to({x:87.9,y:-576.4},0).wait(1).to({x:103.2,y:-587.4},0).wait(1).to({x:117.7,y:-599.5},0).wait(1).to({x:130.9,y:-612.95},0).wait(1).to({x:141.5,y:-628.5},0).wait(1).to({x:148.95,y:-645.85},0).wait(1).to({x:155.3,y:-663.6},0).wait(1).to({x:160.75,y:-681.65},0).wait(1).to({x:165.25,y:-699.95},0).wait(1).to({x:168.55,y:-718.55},0).wait(1).to({x:170.2,y:-737.3},0).wait(1).to({x:170.6,y:-756.2},0).wait(1).to({x:169.75,y:-775.05},0).wait(1).to({x:167.6,y:-793.75},0).wait(1).to({x:164.1,y:-812.3},0).wait(1).to({x:159.1,y:-830.5},0).wait(1).to({x:152.7,y:-848.25},0).wait(1).to({x:144.9,y:-865.45},0).wait(1).to({x:135.7,y:-881.9},0).wait(1).to({x:125.15,y:-897.55},0).wait(1).to({x:113.45,y:-912.3},0).wait(1).to({x:100.55,y:-926.1},0).wait(1).to({x:86.65,y:-938.85},0).wait(1).to({x:71.85,y:-950.45},0).wait(1).to({x:56.05,y:-960.85},0).wait(1).to({x:39.45,y:-969.75},0).wait(1).to({x:21.55,y:-975.5},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-191.8,-1124.2,426.5,1213.8);


// stage content:
(lib.perazza_lab09_fixed = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0];
	this.isSingleFrame = false;
	// timeline functions:
	this.frame_0 = function() {
		if(this.isSingleFrame) {
			return;
		}
		if(this.totalFrames == 1) {
			this.isSingleFrame = true;
		}
		var currentFrame = 0;
		var nextSpawnTime = 0;
		var spawnTime = 71;
		
		this.addEventListener("tick", spawnTimer.bind(this));
		
		function spawnTimer() {
		    currentFrame++;
		    if (currentFrame > nextSpawnTime) {
		        this.purple.x = Math.random() * 1000;
		        this.purple.purpleBalloon.gotoAndStop(1); 
		        
		        nextSpawnTime = currentFrame + spawnTime;
			}
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// PoppedObjectAni_mc
	this.purple = new lib.PoppedObjectAni_mc();
	this.purple.name = "purple";
	this.purple.setTransform(113.95,869.15);

	this.timeline.addTween(cjs.Tween.get(this.purple).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(568.2,1162.6,-389.20000000000005,-208.5999999999999);
// library properties:
lib.properties = {
	id: 'A53AC0C2BFA04591B2C1A299A8D4E5EA',
	width: 1024,
	height: 768,
	fps: 24,
	color: "#9999FF",
	opacity: 1.00,
	manifest: [],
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
an.compositions['A53AC0C2BFA04591B2C1A299A8D4E5EA'] = {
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