(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"LeFavi_SimpleGameLab_III_fixed_atlas_1", frames: [[0,1082,929,459],[0,1543,567,474],[931,1082,625,619],[0,0,1920,1080]]},
		{name:"LeFavi_SimpleGameLab_III_fixed_atlas_2", frames: [[567,0,349,338],[0,0,565,458]]}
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



(lib.CachedBmp_153 = function() {
	this.initialize(ss["LeFavi_SimpleGameLab_III_fixed_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_152 = function() {
	this.initialize(img.CachedBmp_152);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,3843,2190);


(lib.bedroom = function() {
	this.initialize(img.bedroom);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,6016,4016);


(lib.box = function() {
	this.initialize(ss["LeFavi_SimpleGameLab_III_fixed_atlas_2"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.cross = function() {
	this.initialize(ss["LeFavi_SimpleGameLab_III_fixed_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.doll = function() {
	this.initialize(ss["LeFavi_SimpleGameLab_III_fixed_atlas_1"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.flute = function() {
	this.initialize(img.flute);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,1178,2099);


(lib.startscreencopy = function() {
	this.initialize(ss["LeFavi_SimpleGameLab_III_fixed_atlas_1"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.thingy = function() {
	this.initialize(ss["LeFavi_SimpleGameLab_III_fixed_atlas_2"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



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
	this.instance = new lib.CachedBmp_153();
	this.instance.setTransform(752.1,203.15,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_152();
	this.instance_1.setTransform(-0.5,0,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-0.5,0,1921.5,1095);


(lib.plush_btn = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#00ADFB").s().p("AiSGKQgigZgHgqQgFgrAZghIAageQAZggAHg6QAHg2gMglIgQglIgCgDIgKgEQg+gfgYgxQgLgXgFgfQgIguAFgpQADgaAHgXQAKgjAMgUQAVgiAhgSQAVgLAugKQAlgIAUgDQAhgEAZACQAfADAZAOQAbAPAOAZQAOAagFAgQgFAhgXAUQgWAUghACQggACgYgRQAMAYAWARQAVgRAXgHQAbgIAVAJQAaAKANAbQAOAdgJAhQgIAfgYASIAEALQAWBFAABJQABAQADAGQAFAHAUAJQAbAMASAaQATAZAEAeQAEAdgKAeQgJAdgVAWQgfAihIAbQheAjhIABQg6AAgggXg");
	this.shape.setTransform(77.4881,54.8804);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,102.5,96.6);


(lib.perfume_btn = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#00ADFB").s().p("AgLFgQgdgIgbgPIgHgEIgBAAQgOAAgNgIIgJABQgMABgKgGQgKgIgBgLQgBgNAMgJQgCgLAAgOIABgUQAAgUAHgWIACgEQAGgZACgOIABgcIAAgcQABgNAEgKIgDgdIg6gWQgsgPgagOIgQgJQgIgBgIgGQgKgGAAgIIgBgHQgDgIgCgJQgEgJACgLQABgLAHgJIAGgIQAAgDgCgIQgBgGABgMQAAgGgGgMQgDgNAGgOQAGgNAMgGQAQgHAXAGIAkAPQALAFAoAMQAZAIAQAIQAHgZAFgMIADgJIAFgaQAHgfAAgTQAAgSABgGIABgBQgEgHgBgIQgBgOANgJQANgJANAHQAGACAHAHIAHAJIAIACIADABIABgBQAIgEAKABQALABAHAGQALAJgCAMIAAADIALgEIALgGQALgEALgBIAFAAIAGgBIAHgBIADAAQAHgCAGAEQAEACADADQAEACADAFQAFAHAAAJQgBAIgEAGIAAAEQgFAvgGAdIgHAlIgCAiQgBANgFARQANAGAWALIAgATIAJAGIARAGIAGgDQAVgIAXAOQAQAJAJARQAJAOAAAQQAGAOgDANIgBAEIAEAQQAHAXgGAUQgIAXgTAKQgSAJgdgFQgMgCgTgGQg/gRgpgQIgDANIgJAsQgCBFgFAlIAAAAQABAPgBAKQgCAOgHAMQABAFAAAHQgBAIgCAEQgHASgYADIgFAAQgMAAgPgEgAAujZIAFACIACgEIgHACg");
	this.shape.setTransform(-13.1851,-0.9817);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-42.5,-36.6,58.7,71.2);


(lib.headphone_btn = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#00ADFB").s().p("AHwKCIgMgKQgHgEgSABQg9ACgjgcQgLgJgDgJIAAgCIgDAAQgGgBgKgGQhqg/hCgpIgHAAQgTgBgZgOQgQgIgfgTQgOgJgKgEIgXgEQgNgBgPgEQgmATgYAQIgdAUQgQAKgOAFIgNADQgIAGgKAFQgMAGgXAJIgqARQg8AehNgBQhIgBhZgfQgRgGgGgGIgFgGQgzgbg6gNQgRgEgGgEQgMgHAAgLQAAgGAEgGIgDgEIAAgBQgIgGgCgLQgCgMAHgKQgBgeAFgYIAFgYQgHgdgBgfQgEg+AMhhIgBgGQgCgSAAgYQAAgsACgUQACgiAIgbQgDgGAAgNIAAiiIAAgbIAAgBQgHgIABgbQACgbgFg1QgCg0APhLIAOhEQADgPAFgHQAHgKANgEQAMgDANADQARADAbAUQAOALAEAIQADAGAAASIgBAgIABADQAAAHgCAFIAAAGIAAAiQACAUANAKIAHAFQAEAEACADQAEAJgLAMQgMANgBAGQgBADABAGIAAAKQAAAEgCAEIAAAFQgCASgPAKQgIAGgIABIAKAQIAJAHQAOAKAFAHIAIAKIAJAIQAEAFABAKIADAdIABANIABABIACAIQAGADAHAHQAIAIANAXQAJARAEANQAFAQgBAlIABA+IAAANIAGAFIAFAKIAJAOIAKAQIAXAiIAPATIAHAJQAWgBAcAEQBmgQBxgDQAlgBASAEQAmAHA6AlICTBYQATAMAFAKQAEAHAAAIQACAJgIAOQgNAVgTATIA4APIAKADIAFgCQAPgCAVAFIAjAIIAUAEIANAGIALAAIAOACIACgCQAMgLAVAEIAMADQAFABAGADIAEADIAQAAQAUAAANAEQAIgCAMgBIAaAAIAKgBIAGgCIAOgHIAVgGIAVgGQAHgDAPgJIASgVQAVgWAFgPIAFgOQADgIAFgDQAJgFANAFIATANIAKAGQAGAEADAFQAEAHAAAOIgBAlIgBAcQgBAOgCAHQgFARgXAcQAOgFALAJQALAJgBAPIgEARQADAMgBAGQgCAKgMAEQgGACgOAAIhDABQAHABAFADQARAJADAVQACARgIAUQgMAZgYAQQgYARgcABQgSABgFADIgHAIIgHAIQgGAFgIAAQgHAAgGgEgAEIGoQALAFAGABIATABQANACARATIAJAKIAYAKQAOAHAFAEQAKAJgBAKQgBAFgDADQAMAKALAIIBOgQQADgKANgDQAHgBAOABQAPAAAagEIAdgEIgEAAIgdABQgRgBgMgDQgWgGgDgQQgCgHADgGQgUgBgbAAQg2ABgbgHQgUgFgDgMIgBAAIgdgGQhFgMgogKQAWANAXAKgAKUGwIgFABIgBAEIACgBQAGgBACgBQAEgDABgDgAnaCSIAGgBIgBgBIgGgCIABAEgAodhmIgBgLIgEgCIAFANgAqCpeIgBABIALAAIgIgBIgCAAg");
	this.shape.setTransform(283.1377,-567.1942);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,-631.8,355.6,631.8);


(lib.flute_btn = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("ACHf7MgIcg9+IEPh4MAIcA/2g");
	this.shape.setTransform(39.575,195.35);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1,-9,81.2,408.7);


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
	this.text = new cjs.Text("END GAME", "200px 'Arial'", "#FFFFFF");
	this.text.lineHeight = 225;
	this.text.lineWidth = 848;
	this.text.parent = this;
	this.text.setTransform(600.6,206.5);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("ECYfBVWMkujAAAIiaAAMAAAiqrICaAAMEujAAA");
	this.shape.setTransform(994.45,546.15);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFCCCC").s().p("ECWFBVWMkujAAAMAAAiqrMEujAAAICaAAMAAACqrg");
	this.shape_1.setTransform(1009.9,546.15);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(17.6,-1,1968.2,1094.3);


(lib.box_btn = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#00ADFB").s().p("AkBFjQgHgDgFgJQgLgUAHgXQAEgLAIgHQgEgLAIgNQAEgHAQgMIARgMQASgOADgJIACgKQAFgMALgGQAHgDAPgDIAOgHIAHgDQAEgIANgSQALgQAFgLIAAgBIgEgBIgEgCIgIAEQgFACgFgCQgDgBgCgFQgCgEACgEIAGgHIAHgGIAFgDIADgJQALgVASgOIAIgHQACgEABgHQADgPAEgMQgKAFgIgCQgMgCgEgIQgDgEAAgGIACgLIAFgHIgHgCQgIgDgDgCQgFgFAAgJQABgIAEgGQAEgHAIgHIAEgEQgHgJgCgHQgEgKACgHQADgKAJAAQAGABAEAFIAIAJIAHAGIAJgMIAKgQIAMgTIAng5QAdgqAWgPIABgBIATgaQAIgLAGgFQAFgFAEAAIABAAIAMgSQAHgIAGABQAEAAACAEQACADAAAFQgBAEgFAJIgBADQgRA1glA4IgCACIAIgCIAbgFQANgBAEABQAHACALAMIAJAMQAFABAEAEIAuAkIAYAVIAUADQAQABAJAEQAHADADAGQAFAHgEAGQgEAGgIAAIgGAAIgCABIgEACQgEADgIACIgDABQgFADgFgCQgXABgUgJIgGgDIgGgBIgfgHIgLAQQgPAWgNAJIgFADIACAAQAKAGAHAAQAHgBALgGIAXgKQAVgIAKAHQAFAEAFAJQAIAQAFANIAGAWQAHAeABASQACAbgIAUQgKASgDAKQgEARgEAIQgEAKgNAMQgXAUgVgBQgJgBgQgHIgCgBIgCAoQgBAEACACIAFAEQAHACAIAFQAKAHAFAKQAFALgDALQgDAMgLAGIgCACIABABQANASgDAUQgCAQgJAGQgLAHgKgGIgCgBIgEAAQgrAEgfAAQggAAhDgGIgfgCIglACIhOAEQgJABgGgBQgFgCgCgCQAAADgCACQgEAEgFAAQgDAAgEgCgAAVEJQgNgOADgNQACgGAFgFIgBgDIgFgKQgCgGAAgMIAAgVQAAgKACgEQAEgGAKgEIgCgGIgEgPIgEACQgMAIgKAEQgXAHgUgNIgBgBIgHALQgOATgOAOIgPAQQAAAFgEAEIgFAEIgEAFQgFAHgGAAIgBAAIgKAJQgGAFgUAPIgSANIBJgBIA/AAQAqAAAWACIAAAAgABBBZIAAABIAEAFIADAEQgBgDgEgGIgBgBIgBAAg");
	this.shape.setTransform(191.7671,-406.4925);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,-442.2,219.5,442.2);


// stage content:
(lib.LeFavi_SimpleGameLab_III_fixed = function(mode,startPosition,loop,reversed) {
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
		
		this.Plush.addEventListener("click", fl_ClickToGoToAndStopAtFrame_2.bind(this));
		function fl_ClickToGoToAndStopAtFrame_2()
		{
			this.gotoAndStop(2);
		}
		
		this.addEventListener("tick", timer.bind(this));
		function timer()
		{
			timeFrames++;
			this.TimerText.text = "Time: " + Math.round(timeFrames/12) + " secs";
		}
	}
	this.frame_2 = function() {
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.Box.addEventListener("click", fl_ClickToGoToAndStopAtFrame_3.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_3()
		{
			this.gotoAndStop(3);
		}
	}
	this.frame_3 = function() {
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.Headphone.addEventListener("click", fl_ClickToGoToAndStopAtFrame_4.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_4()
		{
			this.gotoAndStop(4);
		}
	}
	this.frame_4 = function() {
		/* Click to Go to Frame and Stop
		Clicking on the specified symbol instance moves the playhead to the specified frame in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		
		Instructions:
		1. Replace the number 5 in the code below with the frame number you would like the playhead to move to when the symbol instance is clicked.
		2.Frame numbers in EaselJS start at 0 instead of 1
		*/
		
		
		this.Perfume.addEventListener("click", fl_ClickToGoToAndStopAtFrame_5.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_5()
		{
			this.gotoAndStop(5);
		}
	}
	this.frame_5 = function() {
		this.Flute.addEventListener("click", fl_ClickToGoToAndStopAtFrame_6.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_6()
		{
			this.gotoAndStop(6);
		}
	}
	this.frame_6 = function() {
		this.FinishText.text = "You finished in " + Math.round(timeFrames/12) + " sec";
		this.Finish.addEventListener("click", fl_ClickToGoToAndPlayFromFrame_3.bind(this));
		
		function fl_ClickToGoToAndPlayFromFrame_3() {
			window.location.reload(true);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1).call(this.frame_1).wait(1).call(this.frame_2).wait(1).call(this.frame_3).wait(1).call(this.frame_4).wait(1).call(this.frame_5).wait(1).call(this.frame_6).wait(1));

	// itemGraphics
	this.instance = new lib.thingy();
	this.instance.setTransform(-75.35,205.5);

	this.instance_1 = new lib.box();
	this.instance_1.setTransform(33.8,248.1);

	this.instance_2 = new lib.doll();
	this.instance_2.setTransform(29.9,243.65,0.6058,0.6058);

	this.instance_3 = new lib.cross();
	this.instance_3.setTransform(-61.05,206.4);

	this.instance_4 = new lib.flute();
	this.instance_4.setTransform(75.15,138.7,0.25,0.25);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[]},1).wait(1));

	// itemButtons
	this.Plush = new lib.plush_btn();
	this.Plush.name = "Plush";
	this.Plush.setTransform(583.3,1005.25,1,1,0,0,0,67.6,64.3);
	new cjs.ButtonHelper(this.Plush, 0, 1, 2, false, new lib.plush_btn(), 3);

	this.Box = new lib.box_btn();
	this.Box.name = "Box";
	this.Box.setTransform(1405.9,650.75,1,1,0,0,0,20.9,52.5);
	new cjs.ButtonHelper(this.Box, 0, 1, 2, false, new lib.box_btn(), 3);

	this.Headphone = new lib.headphone_btn();
	this.Headphone.name = "Headphone";
	this.Headphone.setTransform(1293.2,1021.95,0.9327,1,0,0,0,58.8,30.6);
	new cjs.ButtonHelper(this.Headphone, 0, 1, 2, false, new lib.headphone_btn(), 3);

	this.Perfume = new lib.perfume_btn();
	this.Perfume.name = "Perfume";
	this.Perfume.setTransform(1716.65,674,1,1,0,0,0,13,28.2);
	new cjs.ButtonHelper(this.Perfume, 0, 1, 2, false, new lib.perfume_btn(), 3);

	this.Flute = new lib.flute_btn();
	this.Flute.name = "Flute";
	this.Flute.setTransform(751.95,712.6,1,1,0,0,0,39.1,201.8);
	new cjs.ButtonHelper(this.Flute, 0, 1, 2, false, new lib.flute_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.Plush}]},1).to({state:[{t:this.Box}]},1).to({state:[{t:this.Headphone}]},1).to({state:[{t:this.Perfume}]},1).to({state:[{t:this.Flute}]},1).to({state:[]},1).wait(1));

	// image
	this.instance_5 = new lib.bedroom();
	this.instance_5.setTransform(416.45,49.05,0.2499,0.2499);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1).to({_off:false},0).to({_off:true},5).wait(1));

	// UI
	this.TimerText = new cjs.Text("Time: 0 sec", "66px 'Arial'", "#FFFFFF");
	this.TimerText.name = "TimerText";
	this.TimerText.lineHeight = 76;
	this.TimerText.lineWidth = 418;
	this.TimerText.parent = this;
	this.TimerText.setTransform(2,665.5);

	this.text = new cjs.Text("FIND:", "100px 'Arial'", "#FFFFFF");
	this.text.lineHeight = 114;
	this.text.lineWidth = 221;
	this.text.parent = this;
	this.text.setTransform(107.25,85.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.text},{t:this.TimerText}]},1).to({state:[]},5).wait(1));

	// end
	this.FinishText = new cjs.Text("You finished in 0 sec", "96px 'Arial'", "#FFFFFF");
	this.FinishText.name = "FinishText";
	this.FinishText.lineHeight = 109;
	this.FinishText.lineWidth = 1068;
	this.FinishText.parent = this;
	this.FinishText.setTransform(480.8,550.9);

	this.Finish = new lib.EndScreen_btn();
	this.Finish.name = "Finish";
	this.Finish.setTransform(937.65,546.1,1,1,0,0,0,983.4,546.1);
	new cjs.ButtonHelper(this.Finish, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.Finish},{t:this.FinishText}]},6).wait(1));

	// start
	this.instance_6 = new lib.startscreencopy();
	this.instance_6.setTransform(0.9,0);

	this.Start = new lib.StartScreen_btn();
	this.Start.name = "Start";
	this.Start.setTransform(960.2,546.35,1,1,0,0,0,960.2,547.5);
	new cjs.ButtonHelper(this.Start, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.Start},{t:this.instance_6}]}).to({state:[]},1).wait(6));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(884.7,538.9,1055.3999999999999,555.0000000000001);
// library properties:
lib.properties = {
	id: 'E230DFFC6334EE4D86C858586C09613E',
	width: 1920,
	height: 1080,
	fps: 12,
	color: "#FFCCCC",
	opacity: 1.00,
	manifest: [
		{src:"images/CachedBmp_152.png?1797431594325", id:"CachedBmp_152"},
		{src:"images/bedroom.png?1797431594325", id:"bedroom"},
		{src:"images/flute.png?1797431594325", id:"flute"},
		{src:"images/LeFavi_SimpleGameLab_III_fixed_atlas_1.png?1797431594274", id:"LeFavi_SimpleGameLab_III_fixed_atlas_1"},
		{src:"images/LeFavi_SimpleGameLab_III_fixed_atlas_2.png?1797431594275", id:"LeFavi_SimpleGameLab_III_fixed_atlas_2"}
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
an.compositions['E230DFFC6334EE4D86C858586C09613E'] = {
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