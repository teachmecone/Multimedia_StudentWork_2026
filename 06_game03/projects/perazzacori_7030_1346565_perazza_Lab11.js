(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"perazzacori_7030_1346565_perazza_Lab11_atlas_1", frames: [[813,686,816,615],[0,0,811,843],[813,0,818,684]]}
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



(lib.CachedBmp_156 = function() {
	this.initialize(ss["perazzacori_7030_1346565_perazza_Lab11_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_155 = function() {
	this.initialize(ss["perazzacori_7030_1346565_perazza_Lab11_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_154 = function() {
	this.initialize(ss["perazzacori_7030_1346565_perazza_Lab11_atlas_1"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.gymcopy = function() {
	this.initialize(img.gymcopy);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,6240,4160);// helper functions:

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


(lib.Zebo_mc = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.CachedBmp_156();
	this.instance.setTransform(0,0,0.1164,0.1164);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Zebo_mc, new cjs.Rectangle(0,0,95,71.6), null);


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
	this.text = new cjs.Text("Can you find all the hidden objects", "250px 'Arial'", "#FFFFFF");
	this.text.textAlign = "center";
	this.text.lineHeight = 281;
	this.text.lineWidth = 1201;
	this.text.parent = this;
	this.text.setTransform(969.75,78.3);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("EiWRBVVMAAAiqpMEsiAAAMAAACqpg");
	this.shape.setTransform(961.75,546.125);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,1923.5,1203.5);


(lib.Spraycan_mc = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#CC0000").s().p("AhIBdIgEgBIgGgBIgEgCIgDgBIgFgCIgDgCIgGgCIgDgCIgBgCIgCgCIgEgDIgCgCIgCgCIgBgCIgBgCIgBgCIgBgCIAAgCIgBgCIgBgBIgBgCIAAgCIAAgCIAAgCIgBgGIAAgFIAAgGIABgHIAAgKIAAgCIABgCIAAgBIABgCIABgCIAAgCIABgCIACgBIACgCIACgCIABgCIABgBIACgCIACgCIABgCIABgCIADgCIACgBIAEAAIAAgBIABAAIAAgBIABgCIACgCIADgCIAEgCIAEgBIACgCIADgCIADgCIAGgCIADgCIADgCIADgCIAEgBIACgCIABgCIADgCIAEgCIACgCIADgCIAHgDIAGgDIAGgDIADgBIANgFIAKgDIAIgCIAEgCIAKgDIAKgEIAKgDIACgCIACgBIABAAIADgBIAAAAIAKAAIAEABIADACQAEAEAGACIAHACIAIADIACACIACABIACACIAEACIADACIACACIABACIABACIABACIABABIABACIABACIABACIABACIABACIABACIABACIABACIABABIAAACIABACIAAAEIAAAGIgBAFIABAIIAAAHIAAAJIgBACIgBABIAAACIgCACIAAACIgBACIgBACIgBACIgBACIgCACIgCABIgDAAIgJABIgCACIgBACIgCABIgCABIgCAAIgFACIgEABIgCACIgCACIgDACIgCACIgBACIgEACIgCACIgCACIgCABIgCACIgBAAIgEACIgEACIgBABIgCAAIgEACIgDABIgDABIgEABIgGACIgCABIgDABIgMADIgGADIgBAAIgIADIgJACIgEACIgCABIgDABIgEABIgEACIgDABIgDACIgEACIgCACIgDAAIgEABIgBACIgCABIgCAAIgDABIgRAAg");
	this.shape.setTransform(12.575,9.325);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Spraycan_mc, new cjs.Rectangle(0,0,25.2,18.7), null);


(lib.EndScreen_btn = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("End \nGame", "350px 'Arial'", "#FFFFFF");
	this.text.textAlign = "center";
	this.text.lineHeight = 393;
	this.text.lineWidth = 1424;
	this.text.parent = this;
	this.text.setTransform(1016.95,222.9);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("EidzBZGMAAAiyLME7mAAAMAAACyLg");
	this.shape.setTransform(1009.95,570.225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,2019.9,1140.5);


(lib.Bucket_mc = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#CC0000").s().p("AAMCCQgGgCgGgEIAAgBIgBgBIAAgBIgBgBIgCgCIgBgBIgCgBIgBgBIAAgBIgBgBIgBgBIgCgBIgBgBIgBgBIgCgCIgCgCIgCgCIgDgCIgBgBIgCgBIgBgBIgBgBIgBgBIgDgCIgBgBIgBgBIgDgDIgFgEIgGgFIgDgDIgBgBIgBgBIAAgBIgBgBIgBgBIgBgBIgBgBIAAgBIgBAAIgBgBIAAgBIgBgBIgCgCIgCgCIgCgCIgDgDIgDgDIAAgBIgBAAIgBgBIAAgBIgBgBIgBgBIAAgBIgBgBIgBgBIgBgBIgBgBIgCgBIgCgBIAAAAIgBgBIgBAAIgCgBIgDgBIgBgBIgBgBIgCgBIgDgCIgDgDIgFgFIgEgEIgBgBIgCgBIgDgCIgCgCIgCgCIgBgBIgBgBIgCgBIgBgBIgBgBIgBgBIgBgBIAAgBIgBgBIAAAAIAAgBIgBgBIAAgBIgBgBIgBgBIAAAAIAAgBIAAgBIgBgBIAAgBIAAgBIAAgBIAAgBIAAgBIAAgBIAAgBIAAAAIAAgBIAAgBIAAgBIgBgBIAAgBIAAgBIAAgBIAAgBIAAgBIAAgBIAAgBIAAgBIAAgBIAAgBIAAgBIABgBIAAAAIAAgBIAAgBIAAgBIAAgCIABgDIgBgDIAAgFIAAgEIAAgCIAAgBIAAgBIAAgBIABgBIAAgBIAAgBIAAgBIABgBIABgBIAAgBIABAAIAAgBIAAgBIABgBIAAgBIABgBIAAgBIABgBIABgBIAAgBIAAgBIABgBIAAgBIABgBIAAgBIABgBIAAgBIABAAIAAgBIABgBIABgBIABgBIABgCIADgDIAEgDIAFgEIACgBIABgBIACgBIABgBIABgBIABgBIABgBIACgBIACgBIABgBIABgBIABgBIACgBIABgBIABgBIACAAIAGgDIAJgEIANgDIACgBIAEgBIABAAIAFgDQAIgFAIgDIAIgDIADAAIALAAIAHACQAEACADAEIACABIABABIABAAIABABIABABIAAABIABABIABABIAAABIABABIAAABIABABIABABIAAABIABABIAAABIABABIAAABIABAAIAAABIABABIABABIAAABIABABIAAABIABABIABACIACADIACADIAAABIABAAIABABIABABIAAABIABABIAAABIABABIAAABIABABIAAABIABABIAAABIABABIABABIADABIACABIABABIACAAIABABIABABIACABIABABIABABIABABIABABIABABIAAABIABABIABABIAAABIABABIABABIAAABIABABIABAAIAAABIAAABIABABIAAABIABABIABABIAAABIABABIABABIABABIAAABIABABIABABIABABIABABIAAABIABAAIABABIABABIABABIABABIAAABIABABIAAABIABABIAAABIABABIAAABIABABIAAABIABABIAAABIABABIAAAAIABABIAAABIAAABIABABIABABIAAABIABABIAAABIAAABIAAABIABABIAAABIACABIABABIABABIABABIABAAIACABIABABIABABIABABIAAABIABABIABABIABABIAAABIABABIAAAAIABABIAAABIABABIABABIABABIAAAAIABABIAAABIABABIABABIABABIAAABIABABIAAABIABABIAAABIAAABIABABIAAABIABABIABABIAAABIABAAIABABIABABIAAABIABABIAAABIABABIABABIABABIABABIABABIABABIAAABIABABIAAABIABABIAAABIABAAIAAABIABABIAAABIAAABIABABIAAABIAAABIAAABIABABIAAABIAAABIAAABIAAABIAAABIABABIAAABIAAAAIAAABIAAABIAAABIgBABIAAABIAAABIAAABIAAABIgBABIAAABIAAABIgBABIAAABIgBABIAAABIgBABIAAAAIgBABIgBABIAAABIgBABIgBABIAAABIgBABIgBABIgBABIgBABIAAABIgBABIAAABIgBABIAAABIgBABIgBAAIgBABIAAABIgBABIgBABIAAABIgBABIgCABIgBABIgBABIgBABIgCABIgBABIgBABIgDACIgCABIgCACIgEADIgBABIgEADIgFAEIgLAFIgBABIgBABIgHACIgNAFQgIACgIABIgBAAIgKABQgGAAgGgCg");
	this.shape.setTransform(13.475,13.1818);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Bucket_mc, new cjs.Rectangle(0,0,27,26.4), null);


(lib.BasketballNet_mc = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.CachedBmp_155();
	this.instance.setTransform(0,0,0.3738,0.3738);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.BasketballNet_mc, new cjs.Rectangle(0,0,303.1,315.1), null);


(lib._7Heart_mc = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.CachedBmp_154();
	this.instance.setTransform(0,0,0.0976,0.0976);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib._7Heart_mc, new cjs.Rectangle(0,0,79.9,66.8), null);


(lib.Zebo_btn = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Zebo_mc();
	this.instance.setTransform(47.5,35.8,1,1,0,0,0,47.5,35.8);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,95,71.6);


(lib.Spraycan_btn = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Spraycan_mc();
	this.instance.setTransform(12.6,9.3,1,1,0,0,0,12.6,9.3);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,25.2,18.7);


(lib.Bucket_btn = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Bucket_mc();
	this.instance.setTransform(13.5,13.2,1,1,0,0,0,13.5,13.2);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,27,26.4);


(lib.BasketballNet_btn = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.BasketballNet_mc();
	this.instance.setTransform(151.6,157.6,1,1,0,0,0,151.6,157.6);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,303.1,315.1);


(lib._7Heart_btn = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib._7Heart_mc();
	this.instance.setTransform(39.9,33.4,1,1,0,0,0,39.9,33.4);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,79.9,66.8);


// stage content:
(lib.perazzacori_7030_1346565_perazza_Lab11 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0,1,2,3,4,5,6];
	// timeline functions:
	this.frame_0 = function() {
		this.stop();
		
		
		
		this.Start.addEventListener("click", fl_ClickToGoToAndStopAtFrame.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame()
		{
			this.gotoAndStop(1);
		}
	}
	this.frame_1 = function() {
		timeFrames = 0;
		
		
		this.Bucket.addEventListener("click", fl_ClickToGoToAndStopAtFrame_2.bind(this));
		function fl_ClickToGoToAndStopAtFrame_2()
		{
			this.gotoAndStop(2);
		}
		
		
		this.addEventListener("tick", timer.bind(this));
		function timer()
		{
			timeFrames++;
			this.TimerText.text = "Time: " + Math.round(timeFrames/24) + "sec";
		}
	}
	this.frame_2 = function() {
		this.SprayCan.addEventListener("click", fl_ClickToGoToAndStopAtFrame_3.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_3()
		{
			this.gotoAndStop(3);
		}
	}
	this.frame_3 = function() {
		this.BasketballNet.addEventListener("click", fl_ClickToGoToAndStopAtFrame_4.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_4()
		{
			this.gotoAndStop(4);
		}
	}
	this.frame_4 = function() {
		this.Heart.addEventListener("click", fl_ClickToGoToAndStopAtFrame_5.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_5()
		{
			this.gotoAndStop(5);
		}
	}
	this.frame_5 = function() {
		this.Zebo.addEventListener("click", fl_ClickToGoToAndStopAtFrame_6.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_6()
		{
			this.gotoAndStop(6);
		}
	}
	this.frame_6 = function() {
		this.FinishedText.text = "End time " + Math.round(timeFrames/24) + "sec";
		
		
		this.Finish.addEventListener("click", fl_ClickToGoToAndPlayFromFrame_2.bind(this));
		
		function fl_ClickToGoToAndPlayFromFrame_2()
		{
			window.location.reload(true);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1).call(this.frame_1).wait(1).call(this.frame_2).wait(1).call(this.frame_3).wait(1).call(this.frame_4).wait(1).call(this.frame_5).wait(1).call(this.frame_6).wait(1));

	// itemGraphics
	this.instance = new lib.Bucket_mc();
	this.instance.setTransform(236.85,554.4,14.3882,14.3882,0,0,0,13.5,13.6);

	this.instance_1 = new lib.Spraycan_mc();
	this.instance_1.setTransform(254.25,590.75,15.4217,15.4217,0,0,0,12.6,9.8);

	this.instance_2 = new lib.BasketballNet_mc();
	this.instance_2.setTransform(245.15,558.35,1.3377,1.3377,0,0,0,151.7,157.7);

	this.instance_3 = new lib._7Heart_mc();
	this.instance_3.setTransform(244.75,614.75,5.1214,5.1214,0,0,0,40.2,33.4);

	this.instance_4 = new lib.Zebo_mc();
	this.instance_4.setTransform(243.9,558.65,4.2968,4.2968,0,0,0,47.5,35.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[]},1).wait(1));

	// itemButtons
	this.Bucket = new lib.Bucket_btn();
	this.Bucket.name = "Bucket";
	this.Bucket.setTransform(1725.8,439.6,1,1,0,0,0,13.5,13.2);
	new cjs.ButtonHelper(this.Bucket, 0, 1, 2, false, new lib.Bucket_btn(), 3);

	this.SprayCan = new lib.Spraycan_btn();
	this.SprayCan.name = "SprayCan";
	this.SprayCan.setTransform(994.65,870.9,1,1,0,0,0,12.6,9.3);
	new cjs.ButtonHelper(this.SprayCan, 0, 1, 2, false, new lib.Spraycan_btn(), 3);

	this.BasketballNet = new lib.BasketballNet_btn();
	this.BasketballNet.name = "BasketballNet";
	this.BasketballNet.setTransform(1024,369.95,1,1,0,0,0,151.6,157.6);
	new cjs.ButtonHelper(this.BasketballNet, 0, 1, 2, false, new lib.BasketballNet_btn(), 3);

	this.Heart = new lib._7Heart_btn();
	this.Heart.name = "Heart";
	this.Heart.setTransform(1248.4,632.45,1,1,0,0,0,39.9,33.4);
	new cjs.ButtonHelper(this.Heart, 0, 1, 2, false, new lib._7Heart_btn(), 3);

	this.Zebo = new lib.Zebo_btn();
	this.Zebo.name = "Zebo";
	this.Zebo.setTransform(850.8,547,1,1,0,0,0,47.5,35.8);
	new cjs.ButtonHelper(this.Zebo, 0, 1, 2, false, new lib.Zebo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.Bucket}]},1).to({state:[{t:this.SprayCan}]},1).to({state:[{t:this.BasketballNet}]},1).to({state:[{t:this.Heart}]},1).to({state:[{t:this.Zebo}]},1).to({state:[]},1).wait(1));

	// UI
	this.TimerText = new cjs.Text("Time \n0 sec", "100px 'Arial'", "#FFFFFF");
	this.TimerText.name = "TimerText";
	this.TimerText.textAlign = "center";
	this.TimerText.lineHeight = 114;
	this.TimerText.lineWidth = 492;
	this.TimerText.parent = this;
	this.TimerText.setTransform(244,826.05);

	this.text = new cjs.Text("Find:", "150px 'Arial'", "#FFFFFF");
	this.text.textAlign = "center";
	this.text.lineHeight = 170;
	this.text.lineWidth = 418;
	this.text.parent = this;
	this.text.setTransform(237,90);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.text},{t:this.TimerText}]},1).to({state:[]},5).wait(1));

	// image
	this.instance_5 = new lib.gymcopy();
	this.instance_5.setTransform(498,88,0.2208,0.2208);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#99FF00").ss(1,1,1).p("ECWShUsMAAACpZMksjAAA");
	this.shape.setTransform(957.8,538.125);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#666666").s().p("EiWRBUtMAAAipZMEsiAAAMAAACpZg");
	this.shape_1.setTransform(957.8,538.125);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.instance_5}]},1).to({state:[]},5).wait(1));

	// start
	this.Start = new lib.StartScreen_btn();
	this.Start.name = "Start";
	this.Start.setTransform(957.85,538.1,1,1,0,0,0,961.8,546.1);
	new cjs.ButtonHelper(this.Start, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.Start).to({_off:true},1).wait(6));

	// end
	this.FinishedText = new cjs.Text("End time (sec):", "100px 'Arial'", "#FFFFFF");
	this.FinishedText.name = "FinishedText";
	this.FinishedText.textAlign = "center";
	this.FinishedText.lineHeight = 114;
	this.FinishedText.lineWidth = 910;
	this.FinishedText.parent = this;
	this.FinishedText.setTransform(952.75,947.8);

	this.Finish = new lib.EndScreen_btn();
	this.Finish.name = "Finish";
	this.Finish.setTransform(969.9,549.9,1,1,0,0,0,1010,570.2);
	new cjs.ButtonHelper(this.Finish, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.Finish},{t:this.FinishedText}]},6).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(919.9,519.7,1059.9,675.8);
// library properties:
lib.properties = {
	id: '072E033831484832B82525D5C90D7929',
	width: 1920,
	height: 1080,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/gymcopy.jpg?1797431807371", id:"gymcopy"},
		{src:"images/perazzacori_7030_1346565_perazza_Lab11_atlas_1.png?1797431807324", id:"perazzacori_7030_1346565_perazza_Lab11_atlas_1"}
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
an.compositions['072E033831484832B82525D5C90D7929'] = {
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