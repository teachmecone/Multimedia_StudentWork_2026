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


(lib.Button = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#0033CC").s().p("AiQCxQglgvgNg8IAAiLQANg7AlgvQA7hKBSAAQBSAAA6BKQA6BIAABnQAABng6BKQg6BJhSAAQhSAAg7hJg");
	this.shape.setTransform(19.525,25);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,39.1,50);


(lib.Buttonn = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Button();
	new cjs.ButtonHelper(this.instance, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,39.1,50);


(lib.PopAnim = function(mode,startPosition,loop,reversed) {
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
		
		
		this.button_1.addEventListener("click", fl_ClickToGoToAndPlayFromFrame.bind(this));
		
		function fl_ClickToGoToAndPlayFromFrame()
		{
			this.play();
		}
	}
	this.frame_6 = function() {
		/* Stop at This Frame
		The  timeline will stop/pause at the frame where you insert this code.
		Can also be used to stop/pause the timeline of movieclips.
		*/
		
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(6).call(this.frame_6).wait(1));

	// Layer_1
	this.button_1 = new lib.Buttonn();
	this.button_1.name = "button_1";
	new cjs.ButtonHelper(this.button_1, 0, 1, 1);

	this.instance = new lib.Button();
	this.instance.setTransform(0,0,1.5506,1);
	new cjs.ButtonHelper(this.instance, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.button_1}]}).to({state:[{t:this.instance,p:{scaleY:1}}]},2).to({state:[{t:this.instance,p:{scaleY:1.469}}]},2).to({state:[]},2).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,60.6,73.5);


(lib.popObject = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.PopAnim();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.popObject, new cjs.Rectangle(0,0,39.1,50), null);


// stage content:
(lib.shinnickderek_6446_1334693_Simple_Game_DerekS = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.popObject();
	this.instance.setTransform(459,824.9,1,1,0,0,0,19.5,25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:30.3,regY:36.7,x:473.5,y:820.5},0).wait(1).to({x:477.25,y:804.45},0).wait(1).to({x:481,y:788.35},0).wait(1).to({x:484.7,y:772.3},0).wait(1).to({x:488.45,y:756.2},0).wait(1).to({x:492.2,y:740.15},0).wait(1).to({x:495.95,y:724.05},0).wait(1).to({x:499.65,y:708},0).wait(1).to({x:503.4,y:691.9},0).wait(1).to({x:507.15,y:675.85},0).wait(1).to({x:510.9,y:659.8},0).wait(1).to({x:503.85,y:643.15},0).wait(1).to({x:496.8,y:626.5},0).wait(1).to({x:489.75,y:609.85},0).wait(1).to({x:482.7,y:593.25},0).wait(1).to({x:475.7,y:576.6},0).wait(1).to({x:468.65,y:559.95},0).wait(1).to({x:461.6,y:543.3},0).wait(1).to({x:454.55,y:526.65},0).wait(1).to({x:447.5,y:510.05},0).wait(1).to({x:440.5,y:493.4},0).wait(1).to({x:433.45,y:476.75},0).wait(1).to({x:426.4,y:460.1},0).wait(1).to({x:432.6,y:446.25},0).wait(1).to({x:438.85,y:432.4},0).wait(1).to({x:445.05,y:418.5},0).wait(1).to({x:451.25,y:404.65},0).wait(1).to({x:457.45,y:390.8},0).wait(1).to({x:463.65,y:376.9},0).wait(1).to({x:469.9,y:363.05},0).wait(1).to({x:476.1,y:349.2},0).wait(1).to({x:482.3,y:335.3},0).wait(1).to({x:488.5,y:321.45},0).wait(1).to({x:494.7,y:307.6},0).wait(1).to({x:500.95,y:293.7},0).wait(1).to({x:507.15,y:279.85},0).wait(1).to({x:513.35,y:265.95},0).wait(1).to({x:504.45,y:247.85},0).wait(1).to({x:495.55,y:229.7},0).wait(1).to({x:486.65,y:211.6},0).wait(1).to({x:477.75,y:193.45},0).wait(1).to({x:468.8,y:175.3},0).wait(1).to({x:459.9,y:157.2},0).wait(1).to({x:451,y:139.05},0).wait(1).to({x:442.1,y:120.9},0).wait(1).to({x:433.2,y:102.8},0).wait(1).to({x:424.3,y:84.65},0).wait(1).to({x:426.2,y:78.4},0).wait(1).to({x:428.1,y:72.2},0).wait(1).to({x:429.95,y:65.95},0).wait(1).to({x:431.85,y:59.75},0).wait(1).to({x:433.75,y:53.5},0).wait(1).to({x:435.65,y:47.3},0).wait(1).to({x:437.55,y:41.05},0).wait(1).to({x:439.45,y:34.9},0).wait(1).to({x:441.35,y:28.65},0).wait(1).to({x:443.25,y:22.45},0).wait(1).to({x:445.15,y:16.2},0).wait(1).to({x:447.05,y:10},0).wait(1).to({x:448.95,y:3.75},0).wait(1).to({x:450.8,y:-2.45},0).wait(1).to({x:452.7,y:-8.7},0).wait(1).to({x:454.6,y:-14.9},0).wait(1).to({x:456.5,y:-21.15},0).wait(1).to({x:458.4,y:-27.35},0).wait(1).to({x:460.3,y:-33.6},0).wait(1).to({x:462.2,y:-39.8},0).wait(1).to({x:464.1,y:-46.05},0).wait(1).to({x:466,y:-52.25},0).wait(1).to({x:467.9,y:-58.5},0).wait(1).to({x:469.8,y:-64.75},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(906.1,282.6,-384,567.3);
// library properties:
lib.properties = {
	id: '3C51DB9D4680BF448625D6B81DBF6080',
	width: 1024,
	height: 768,
	fps: 24,
	color: "#FFFFFF",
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
an.compositions['3C51DB9D4680BF448625D6B81DBF6080'] = {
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