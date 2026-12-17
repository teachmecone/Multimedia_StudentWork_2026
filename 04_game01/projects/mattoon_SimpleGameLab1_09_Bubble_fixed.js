(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"mattoon_SimpleGameLab1_09_Bubble_fixed_atlas_1", frames: [[0,1340,332,257],[0,0,1367,1338]]}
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



(lib.CachedBmp_136 = function() {
	this.initialize(ss["mattoon_SimpleGameLab1_09_Bubble_fixed_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.MagicBubble = function() {
	this.initialize(ss["mattoon_SimpleGameLab1_09_Bubble_fixed_atlas_1"]);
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


(lib.poppedobjectbutton_btn = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.MagicBubble();
	this.instance.setTransform(-4,-3,0.069,0.0706);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.0764,scaleY:0.078,x:-9,y:-8},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-9,-8,104.4,104.4);


(lib.ObjectPopped_mc = function(mode,startPosition,loop,reversed) {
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
	this.frame_8 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(8).call(this.frame_8).wait(1));

	// Layer_1
	this.PoppedObjectButton = new lib.poppedobjectbutton_btn();
	this.PoppedObjectButton.name = "PoppedObjectButton";
	this.PoppedObjectButton.setTransform(45.2,45.2,1,1,0,0,0,45.2,45.2);
	new cjs.ButtonHelper(this.PoppedObjectButton, 0, 1, 1);

	this.instance = new lib.CachedBmp_136();
	this.instance.setTransform(-47.4,-11,0.5,0.5);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgyNVQgQgGgMgNQgPgRgGgdQgEgTAAgiIABiQQAAgjAEgTQAGgeAQgRQAVgWAiADQAgACARAYQAPAVADAvQAEA6gDCEQgBAXgBAKQgDATgHANQgIAOgOAKQgNAKgRACIgKABQgLAAgMgEgAtWIGQgQgHgMgNQgagfAIgwQAFgeAYgwQAWgtATgaQARgXAfgeIAogpQBJhIAnggQAbgVAQgGQAYgJAaAHQAaAGAQATQAQAUABAaQAAAbgPAUQgJALgSAMIgfAUQgXATgXAnQgRAegJALQgFAGgeAcQgUASgcAiQghAngKAYIgGASIgIARQgIAQgQAJQgPAKgRACIgGAAQgPAAgOgGgANTE/IgfgGIgegIIghgIQgTgFgMgHIgSgKQgLgHgIgCQgKgEgXABIg5ACQgQAAgKADIgRALQgSAMgVADQgWACgSgJQgWgNgLgcQgIgSgFgiQgCgQAAgLQABgTALgQQALgQARgHQAQgIAkgFIAUgHIAVgGQAOgEAWABIAlABIAogBQAYgBAQADQAPACAkAMQAmANAWAMIAUAMIAVAMIAYAKQAPAGAIAHQAZASAJAlQAGAYgGATQgHAfgcAOQgSAKgXAAQgKAAgLgCgABZDmQgugTgcgWQgjgcgMgjQgPgrAXgrQAWgrAqgMQARgEAXAAIApADIApAEQAXAEAQAIQATAIANAQQANASgBAUQAAAIgEAQQgFARAAAIQgBANAIAXQAIAZAAAMQgBAYgUATQgTARgaAEIgOABQgiAAgwgTgAnfiOQgegHgSgIQgagMgNgSQgTgbAEgnQAEghATgkQAagzAigTQAdgRA6gCQBFgBAvARQAYAJAbARQAPAKAfAXQAlAcAMARQAXAigEAzQgFAugaAXQgZAUg7ABIgIAAQh0AAhugagAMRlcIiBgBQgngBgSgCQgggEgXgLQgcgNgQgZQgRgbAGgbQAFgVARgRQAQgPAWgIQAcgKA9AAQBPABAgADQBPAIAlAlQAXAYACAiQADAjgXAUQgPANgZAFQgOADgXAAIgIgBgAt+mUQgagHgPgVQgOgVgBgbQgBgZALgYQAUgrAzgbQAhgRA/gRQAkgKAXgDQAigEAaAFQAgAGAXAVQAYAXACAdQACAVgLAUQgMATgTAJQgOAHgXACIgmADQgYADgnANQgjALgOAKQgGAFgQAQQgNANgKAGQgOAHgPAAQgKAAgKgDgADLocQgSgFgMgMQgUgTgJgtQgMg+ANgpQAIgZAWgeQAtg9A2gNQAggIAfAMQAgANAMAdQAHARgCATQgCAUgLAPQgHAKgXATQgVARgIAMQgJAPgFAgQgFAigGANQgHAQgOAMQgOAMgQAEQgJACgIAAQgJAAgJgCg");
	this.shape.setTransform(48.5774,67.2057);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgPQnQgagBgVgRQgVgSgEgaQgCgMACgMQACgOAIgNQANgWAagJQAagJAXAKQAYAJAOAYQANAZgFAZQgFAZgVASQgUARgZAAIgBAAgAvEKrQgaAAgVgSQgVgSgEgZQgCgMACgMQACgPAIgNQANgWAagIQAagJAYAJQAYAKAOAYQANAYgFAZQgFAZgVASQgUARgaAAIgBAAgARmF1QgZgDgRgPQgRgQgFgXQgGgYAJgVQAGgPAMgKQAZgYAiAEQAXADASARQASAQAEAXQAFAXgKAWQgKAWgUAMQgQAJgUAAIgIAAgAP0ltQgZAAgVgSQgVgSgFgZQgCgMACgMQADgPAHgMQAOgWAagJQAagJAYAKQAYAJANAYQAOAZgFAZQgFAZgWARQgUARgZAAIgCAAgAx0mWQgZgCgRgPQgRgQgFgXQgGgYAJgWQAHgOALgLQAagXAhAEQAXADASARQASARAFAWQAEAXgKAWQgKAWgUAMQgQAJgTAAIgJgBgAHYuTQgWgDgRgRQgSgRgEgWQgCgMACgNQADgUANgPQAMgPARgHQAVgJAYAGQAXAFAPARQAPARADAYQADAYgLAUQgLAUgWAKQgQAIgQAAIgMgBg");
	this.shape_1.setTransform(51.3013,71.7927);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.PoppedObjectButton}]}).to({state:[{t:this.instance}]},2).to({state:[{t:this.shape}]},2).to({state:[{t:this.shape_1}]},2).to({state:[]},2).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-69.4,-34.4,241.4,212.5);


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
	this.PopButton = new lib.ObjectPopped_mc();
	this.PopButton.name = "PopButton";
	this.PopButton.setTransform(44.2,45.2,1,1,0,0,0,45.2,45.2);

	this.timeline.addTween(cjs.Tween.get(this.PopButton).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.PopObject_mc, new cjs.Rectangle(-5,-3,94.4,94.4), null);


(lib.PoppedObjectAnim_mc = function(mode,startPosition,loop,reversed) {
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
	this.PoppingAnim.setTransform(48.3,1.15,1,1,0,0,0,45.1,45.1);

	this.timeline.addTween(cjs.Tween.get(this.PoppingAnim).wait(1).to({regX:50.3,regY:71.8,x:67.35,y:16.7},0).wait(1).to({x:78.85,y:5.45},0).wait(1).to({x:88.2,y:-5.9},0).wait(1).to({x:95.65,y:-17.3},0).wait(1).to({x:101.3,y:-28.85},0).wait(1).to({x:105.4,y:-40.55},0).wait(1).to({x:108.05,y:-52.45},0).wait(1).to({x:109.35,y:-64.55},0).wait(1).to({x:109.45,y:-76.9},0).wait(1).to({x:108.4,y:-89.55},0).wait(1).to({x:106.3,y:-102.55},0).wait(1).to({x:103.3,y:-115.85},0).wait(1).to({x:99.45,y:-129.65},0).wait(1).to({x:80.05,y:-138.8},0).wait(1).to({x:62.1,y:-148.7},0).wait(1).to({x:45.8,y:-159.2},0).wait(1).to({x:31.15,y:-170.4},0).wait(1).to({x:18.3,y:-182.3},0).wait(1).to({x:7.25,y:-194.8},0).wait(1).to({x:-1.9,y:-207.9},0).wait(1).to({x:-9.15,y:-221.6},0).wait(1).to({x:-14.4,y:-235.8},0).wait(1).to({x:-17.75,y:-250.55},0).wait(1).to({x:-19.2,y:-265.7},0).wait(1).to({x:-18.8,y:-281.25},0).wait(1).to({x:-16.65,y:-297.15},0).wait(1).to({x:-12.75,y:-313.35},0).wait(1).to({x:5.3,y:-327.45},0).wait(1).to({x:21.7,y:-341.2},0).wait(1).to({x:36.65,y:-354.65},0).wait(1).to({x:50.1,y:-367.75},0).wait(1).to({x:62.15,y:-380.6},0).wait(1).to({x:72.8,y:-393.15},0).wait(1).to({x:82.15,y:-405.45},0).wait(1).to({x:90.2,y:-417.55},0).wait(1).to({x:96.9,y:-429.45},0).wait(1).to({x:102.3,y:-441.1},0).wait(1).to({x:106.35,y:-452.65},0).wait(1).to({x:109.1,y:-463.95},0).wait(1).to({x:110.5,y:-475.15},0).wait(1).to({y:-486.2},0).wait(1).to({x:109.15,y:-497.15},0).wait(1).to({x:89.25,y:-508},0).wait(1).to({x:70.45,y:-519.3},0).wait(1).to({x:52.8,y:-531.05},0).wait(1).to({x:36.5,y:-543.2},0).wait(1).to({x:21.5,y:-555.75},0).wait(1).to({x:7.9,y:-568.65},0).wait(1).to({x:-4.25,y:-581.9},0).wait(1).to({x:-14.9,y:-595.45},0).wait(1).to({x:-24,y:-609.25},0).wait(1).to({x:-31.55,y:-623.3},0).wait(1).to({x:-37.6,y:-637.5},0).wait(1).to({x:-42.15,y:-651.85},0).wait(1).to({x:-45.2,y:-666.3},0).wait(1).to({x:-46.9,y:-680.8},0).wait(1).to({x:-33.65,y:-695},0).wait(1).to({x:-21.65,y:-708.8},0).wait(1).to({x:-10.9,y:-722.3},0).wait(1).to({x:-1.35,y:-735.45},0).wait(1).to({x:7.1,y:-748.35},0).wait(1).to({x:14.4,y:-760.9},0).wait(1).to({x:20.65,y:-773.25},0).wait(1).to({x:25.75,y:-785.3},0).wait(1).to({x:29.8,y:-797.2},0).wait(1).to({x:32.8,y:-808.85},0).wait(1).to({x:34.7,y:-820.3},0).wait(1).to({x:35.5,y:-831.6},0).wait(1).to({x:35.2,y:-842.7},0).wait(1).to({x:33.8,y:-853.65},0).wait(1).to({x:31.15,y:-864.5},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-107.2,-944.3,261.8,991.8);


// stage content:
(lib.mattoon_SimpleGameLab1_09_Bubble_fixed = function(mode,startPosition,loop,reversed) {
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
		
		function spawnTimer()
		{
			currentFrame++;
			if(currentFrame > nextSpawnTime)
			{
				this.Object.x = Math.random() * 1000;
				this.Object.PoppingAnim.PopButton.gotoAndStop(0);
				nextSpawnTime = currentFrame + spawnTime;
			}
		
			
			
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// PoppedObjectAnim_mc
	this.Object = new lib.PoppedObjectAnim_mc();
	this.Object.name = "Object";
	this.Object.setTransform(190.3,1327.85,1,1,0,0,0,136.8,504.4);

	this.timeline.addTween(cjs.Tween.get(this.Object).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(563.7,1160.5,-417.6,-289.6);
// library properties:
lib.properties = {
	id: 'DE5BB918ED4A644B9B9A14C332C941D5',
	width: 1024,
	height: 768,
	fps: 24,
	color: "#111111",
	opacity: 1.00,
	manifest: [
		{src:"images/mattoon_SimpleGameLab1_09_Bubble_fixed_atlas_1.png?1797429908447", id:"mattoon_SimpleGameLab1_09_Bubble_fixed_atlas_1"}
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
an.compositions['DE5BB918ED4A644B9B9A14C332C941D5'] = {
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