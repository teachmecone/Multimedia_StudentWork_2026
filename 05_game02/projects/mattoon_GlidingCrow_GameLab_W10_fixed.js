(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"mattoon_GlidingCrow_GameLab_W10_fixed_atlas_1", frames: [[84,388,52,47],[485,0,195,229],[0,0,293,192],[0,194,293,192],[0,445,82,52],[0,388,82,55],[84,437,48,44],[295,249,232,197],[295,0,188,247]]}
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



(lib.Backleg = function() {
	this.initialize(ss["mattoon_GlidingCrow_GameLab_W10_fixed_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.Backwing = function() {
	this.initialize(ss["mattoon_GlidingCrow_GameLab_W10_fixed_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.Body = function() {
	this.initialize(ss["mattoon_GlidingCrow_GameLab_W10_fixed_atlas_1"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.Body2 = function() {
	this.initialize(ss["mattoon_GlidingCrow_GameLab_W10_fixed_atlas_1"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.Eyesandbeak1 = function() {
	this.initialize(ss["mattoon_GlidingCrow_GameLab_W10_fixed_atlas_1"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.Eyesandbeak2 = function() {
	this.initialize(ss["mattoon_GlidingCrow_GameLab_W10_fixed_atlas_1"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.Frontleg = function() {
	this.initialize(ss["mattoon_GlidingCrow_GameLab_W10_fixed_atlas_1"]);
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.Frontwing = function() {
	this.initialize(ss["mattoon_GlidingCrow_GameLab_W10_fixed_atlas_1"]);
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.Frontwingdown = function() {
	this.initialize(ss["mattoon_GlidingCrow_GameLab_W10_fixed_atlas_1"]);
	this.gotoAndStop(8);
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


(lib.StartGame_btn = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("Start!", "91px 'Arial'");
	this.text.lineHeight = 104;
	this.text.lineWidth = 236;
	this.text.parent = this;
	this.text.setTransform(112.35,8.5);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(5,2,0,3).p("Egj7gKQMBH3AAAIAAUhMhH3AAAg");
	this.shape.setTransform(229.975,65.7);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#660099").s().p("Egj7AKRIAA0hMBH3AAAIAAUhg");
	this.shape_1.setTransform(229.975,65.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-2.5,-2.5,465,136.4);


(lib.Scoregate_mc = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#93C8E3").ss(27,2,0,3).p("EAAAghPMAAABCf");
	this.shape.setTransform(0,212.775);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Scoregate_mc, new cjs.Rectangle(-13.5,-13.5,27,452.6), null);


(lib.PlayerFrontWingDown_mc = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Frontwingdown();
	this.instance.setTransform(0,0,1,0.9316);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.PlayerFrontWingDown_mc, new cjs.Rectangle(0,0,188,230.1), null);


(lib.PlayerFrontWing_mc = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Frontwing();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.PlayerFrontWing_mc, new cjs.Rectangle(0,0,232,197), null);


(lib.PlayerFrontLimb_mc = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Frontleg();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.PlayerFrontLimb_mc, new cjs.Rectangle(0,0,48,44), null);


(lib.PlayerFace2_mc = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Eyesandbeak2();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.PlayerFace2_mc, new cjs.Rectangle(0,0,82,55), null);


(lib.PlayerFace1_mc = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Eyesandbeak1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.PlayerFace1_mc, new cjs.Rectangle(0,0,82,52), null);


(lib.PlayerBody2_mc = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Body2();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.PlayerBody2_mc, new cjs.Rectangle(0,0,293,192), null);


(lib.PlayerBody_mc = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Body();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.PlayerBody_mc, new cjs.Rectangle(0,0,293,192), null);


(lib.PlayerBackWing_mc = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Backwing();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.PlayerBackWing_mc, new cjs.Rectangle(0,0,195,229), null);


(lib.PlayerBackLimb_mc = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Backleg();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.PlayerBackLimb_mc, new cjs.Rectangle(0,0,52,47), null);


(lib.Obstacle_mc = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#333333").ss(5,1,1).p("EgO6hj/Id1AAMAAADH/I91AAg");
	this.shape.setTransform(95.5,640);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(204,204,204,0.498)").s().p("EgO6BkAMAAAjH/Id1AAMAAADH/g");
	this.shape_1.setTransform(95.5,640);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Obstacle_mc, new cjs.Rectangle(-2.5,-2.5,196,1285), null);


(lib.Obstacles_mc = function(mode,startPosition,loop,reversed) {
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
	this.Obstacles = new lib.Obstacle_mc();
	this.Obstacles.name = "Obstacles";
	this.Obstacles.setTransform(95.5,640,1,1,0,0,0,95.5,640);

	this.Obstacles_1 = new lib.Obstacle_mc();
	this.Obstacles_1.name = "Obstacles_1";
	this.Obstacles_1.setTransform(95.5,2400.35,1,1,0,0,0,95.5,640);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.Obstacles_1},{t:this.Obstacles}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Obstacles_mc, new cjs.Rectangle(-2.5,-2.5,196,3045.4), null);


(lib.MovingObstacles_mc = function(mode,startPosition,loop,reversed) {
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
		exportRoot.MovingObstacles.y = Math.random() * 300;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(48));

	// ScoreGate
	this.ScoreGate = new lib.Scoregate_mc();
	this.ScoreGate.name = "ScoreGate";
	this.ScoreGate.setTransform(289.8,604.95,1,1,0,0,0,0,212.8);

	this.timeline.addTween(cjs.Tween.get(this.ScoreGate).wait(1).to({x:260.95},0).wait(1).to({x:232.1},0).wait(1).to({x:203.3},0).wait(1).to({x:174.45},0).wait(1).to({x:145.65},0).wait(1).to({x:116.8},0).wait(1).to({x:88},0).wait(1).to({x:59.15},0).wait(1).to({x:30.35},0).wait(1).to({x:1.5},0).wait(1).to({x:-27.25},0).wait(1).to({x:-56.1},0).wait(1).to({x:-84.9},0).wait(1).to({x:-113.75},0).wait(1).to({x:-142.55},0).wait(1).to({x:-171.4},0).wait(1).to({x:-200.25},0).wait(1).to({x:-229.05},0).wait(1).to({x:-257.9},0).wait(1).to({x:-286.7},0).wait(1).to({x:-315.55},0).wait(1).to({x:-344.35},0).wait(1).to({x:-373.2},0).wait(1).to({x:-402},0).wait(1).to({x:-430.85},0).wait(1).to({x:-459.65},0).wait(1).to({x:-488.5},0).wait(1).to({x:-517.3},0).wait(1).to({x:-546.15},0).wait(1).to({x:-574.95},0).wait(1).to({x:-603.8},0).wait(1).to({x:-632.65},0).wait(1).to({x:-661.45},0).wait(1).to({x:-690.3},0).wait(1).to({x:-719.1},0).wait(1).to({x:-747.95},0).wait(1).to({x:-776.75},0).wait(1).to({x:-805.6},0).wait(1).to({x:-834.4},0).wait(1).to({x:-863.25},0).wait(1).to({x:-892.05},0).wait(1).to({x:-920.9},0).wait(1).to({x:-949.7},0).wait(1).to({x:-978.55},0).wait(1).to({x:-1007.35},0).wait(1).to({x:-1036.2},0).wait(1).to({x:-1065.05},0).wait(1));

	// MovingObstacles
	this.MovingObstacle = new lib.Obstacles_mc();
	this.MovingObstacle.name = "MovingObstacle";
	this.MovingObstacle.setTransform(292.4,604.8,1,1,0,0,0,95.5,1520.2);

	this.timeline.addTween(cjs.Tween.get(this.MovingObstacle).wait(1).to({x:263.55,y:604.85},0).wait(1).to({x:234.7},0).wait(1).to({x:205.9},0).wait(1).to({x:177.05},0).wait(1).to({x:148.25},0).wait(1).to({x:119.4},0).wait(1).to({x:90.65},0).wait(1).to({x:61.8},0).wait(1).to({x:33},0).wait(1).to({x:4.15},0).wait(1).to({x:-24.65},0).wait(1).to({x:-53.5},0).wait(1).to({x:-82.3},0).wait(1).to({x:-111.15},0).wait(1).to({x:-139.95},0).wait(1).to({x:-168.8},0).wait(1).to({x:-197.65},0).wait(1).to({x:-226.45},0).wait(1).to({x:-255.3},0).wait(1).to({x:-284.1},0).wait(1).to({x:-312.95},0).wait(1).to({x:-341.75},0).wait(1).to({x:-370.6},0).wait(1).to({x:-399.4},0).wait(1).to({x:-428.25},0).wait(1).to({x:-457.05},0).wait(1).to({x:-485.9},0).wait(1).to({x:-514.7},0).wait(1).to({x:-543.55},0).wait(1).to({x:-572.35},0).wait(1).to({x:-601.2},0).wait(1).to({x:-630},0).wait(1).to({x:-658.85},0).wait(1).to({x:-687.7},0).wait(1).to({x:-716.5},0).wait(1).to({x:-745.35},0).wait(1).to({x:-774.15},0).wait(1).to({x:-803},0).wait(1).to({x:-831.8},0).wait(1).to({x:-860.65},0).wait(1).to({x:-889.45},0).wait(1).to({x:-918.3},0).wait(1).to({x:-947.1},0).wait(1).to({x:-975.95},0).wait(1).to({x:-1004.75},0).wait(1).to({x:-1033.6},0).wait(1).to({x:-1062.4},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1160.4,-917.9,1550.8000000000002,3045.4);


(lib.PlayerGlidingAnim_mc = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// PlayerFrontWing_mc
	this.instance = new lib.PlayerFrontWing_mc();
	this.instance.setTransform(116,123.5,1,1,0,0,0,116,98.5);

	this.instance_1 = new lib.PlayerFrontWingDown_mc();
	this.instance_1.setTransform(162.1,288.35,1,1,0,0,0,94,115);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{scaleY:1,y:123.5}}]}).to({state:[{t:this.instance,p:{scaleY:0.9228,y:130.3}}]},1).to({state:[{t:this.instance_1,p:{regY:115,y:288.35}}]},1).to({state:[{t:this.instance_1,p:{regY:115.1,y:288.45}}]},1).to({state:[{t:this.instance_1,p:{regY:115.1,y:288.45}}]},1).to({state:[{t:this.instance,p:{scaleY:1,y:123.5}}]},1).wait(1));

	// PlayerFrontLimb_mc
	this.instance_2 = new lib.PlayerFrontLimb_mc();
	this.instance_2.setTransform(182,267,1,1,0,0,0,24,22);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({scaleY:0.956,y:264.05},0).wait(1).to({scaleY:0.912,y:261.1},0).wait(3).to({scaleY:1,y:267},0).wait(1));

	// PlayerFace1_mc
	this.instance_3 = new lib.PlayerFace1_mc();
	this.instance_3.setTransform(304,151,1,1,0,0,0,41,26);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1).to({scaleY:0.956,y:153.15},0).wait(1).to({scaleY:0.912,y:155.35},0).wait(3).to({scaleY:1,y:151},0).wait(1));

	// PlayerBody_mc
	this.instance_4 = new lib.PlayerBody_mc();
	this.instance_4.setTransform(160.5,201,1,1,0,0,0,146.5,96);

	this.instance_5 = new lib.PlayerBody2_mc();
	this.instance_5.setTransform(161,200.8,1,0.912,0,0,0,146.5,96);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4,p:{scaleY:1}}]}).to({state:[{t:this.instance_4,p:{scaleY:0.9646}}]},1).to({state:[{t:this.instance_5,p:{y:200.8}}]},1).to({state:[{t:this.instance_5,p:{y:200.75}}]},1).to({state:[{t:this.instance_5,p:{y:200.75}}]},1).to({state:[{t:this.instance_4,p:{scaleY:1}}]},1).wait(1));

	// PlayerBackLimb_mc
	this.instance_6 = new lib.PlayerBackLimb_mc();
	this.instance_6.setTransform(203,260.5,1,1,0,0,0,26,23.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1).to({scaleY:0.956,y:257.85},0).wait(1).to({scaleY:0.912,y:255.3},0).wait(3).to({scaleY:1,y:260.5},0).wait(1));

	// PlayerBackWing_mc
	this.instance_7 = new lib.PlayerBackWing_mc();
	this.instance_7.setTransform(135.5,114.5,1,1,0,0,0,97.5,114.5);

	this.instance_8 = new lib.PlayerFrontWingDown_mc();
	this.instance_8.setTransform(161.45,288.7,1,1,9.5057,0,0,90.5,114.6);
	var instance_8Filter_1 = new cjs.ColorFilter(1,1,1,1,0,0,0,0);
	this.instance_8.filters = [instance_8Filter_1];
	this.instance_8.cache(-2,-2,192,234);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7,p:{scaleY:1,y:114.5}}]}).to({state:[{t:this.instance_7,p:{scaleY:0.9411,y:123}}]},1).to({state:[{t:this.instance_8,p:{regX:90.5,regY:114.6,rotation:9.5057,x:161.45,y:288.7}}]},1).to({state:[{t:this.instance_8,p:{regX:94,regY:115.1,rotation:9.506,x:164.8,y:289.65}}]},1).to({state:[{t:this.instance_8,p:{regX:94,regY:115.1,rotation:9.506,x:164.8,y:289.65}}]},1).to({state:[{t:this.instance_7,p:{scaleY:1,y:114.5}}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(instance_8Filter_1).wait(2).to(new cjs.ColorFilter(0.75,0.75,0.75,1,0,0,0,0), 0).wait(3));

	this.filterCacheList = [];
	this.filterCacheList.push({instance: this.instance_8, startFrame:2, endFrame:2, x:-2, y:-2, w:192, h:234});
	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,345,418.7);


(lib.PlayerFallingAnim_mc = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// PlayerFace2_mc
	this.instance = new lib.PlayerFace2_mc();
	this.instance.setTransform(333.9,175,1,1,-1.0063,0,0,40.1,27.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:41,regY:27.5,rotation:-1.224,x:334.55,y:174.15},0).wait(1).to({rotation:-1.441,x:334.3,y:173.65},0).wait(1).to({rotation:-1.658,x:334.05,y:173.15},0).wait(1).to({rotation:-1.8749,x:333.8,y:172.65},0).wait(1).to({rotation:-2.0919,x:333.55,y:172.15},0).wait(1).to({rotation:-2.3089,x:333.3,y:171.65},0).wait(1).to({rotation:-2.5258,x:333.05,y:171.1},0).wait(1).to({rotation:-2.7428,x:332.8,y:170.6},0).wait(1).to({rotation:-2.9598,x:332.6,y:170.1},0).wait(1).to({rotation:-3.1768,x:332.35,y:169.6},0).wait(1).to({rotation:-3.3937,x:332.15,y:169.05},0).wait(1).to({rotation:-3.6107,x:331.9,y:168.55},0).wait(1).to({rotation:-3.8277,x:331.65,y:168.1},0).wait(1).to({rotation:-4.0446,x:331.4,y:167.6},0).wait(1).to({rotation:-4.2616,x:331.2,y:167.05},0).wait(1).to({rotation:-4.4786,x:330.95,y:166.55},0).wait(1).to({rotation:-4.6956,x:330.7,y:166.05},0).wait(1).to({rotation:-4.9125,x:330.45,y:165.55},0).wait(1).to({rotation:-5.1295,x:330.2,y:165.1},0).wait(1).to({rotation:-5.3465,x:329.95,y:164.6},0).wait(1).to({rotation:-5.5634,x:329.7,y:164.05},0).wait(1).to({rotation:-5.7804,x:329.5,y:163.5},0).wait(1).to({rotation:-5.9974,x:329.25,y:163},0).wait(1).to({rotation:-6.2144,x:329.05,y:162.5},0).wait(1).to({rotation:-6.4313,x:328.8,y:162.05},0).wait(1).to({rotation:-6.6483,x:328.55,y:161.5},0).wait(1).to({rotation:-6.8653,x:328.3,y:161},0).wait(1).to({rotation:-7.0822,x:328.1,y:160.5},0).wait(1).to({rotation:-7.2992,x:327.8,y:160.05},0).wait(1).to({rotation:-7.5162,x:327.6,y:159.5},0).wait(1).to({rotation:-7.7332,x:327.4,y:159},0).wait(1).to({rotation:-7.9501,x:327.1,y:158.5},0).wait(1).to({rotation:-8.1671,x:326.9,y:158},0).wait(1).to({rotation:-8.3841,x:326.6,y:157.45},0).wait(1).to({rotation:-8.601,x:326.4,y:156.95},0).wait(1).to({rotation:-8.818,x:326.15,y:156.45},0).wait(1).to({rotation:-9.035,x:325.9,y:155.95},0).wait(1).to({rotation:-9.252,x:325.65,y:155.45},0).wait(1).to({rotation:-9.4689,x:325.45,y:154.95},0).wait(1).to({rotation:-9.6859,x:325.2,y:154.45},0).wait(1).to({rotation:-9.9029,x:325,y:153.95},0).wait(1).to({rotation:-10.1198,x:324.75,y:153.4},0).wait(1).to({rotation:-10.3368,x:324.5,y:152.95},0).wait(1).to({rotation:-10.5538,x:324.25,y:152.45},0).wait(1).to({rotation:-10.7708,x:324.05,y:151.9},0).wait(1).to({rotation:-10.9877,x:323.8,y:151.45},0).wait(1).to({rotation:-11.2047,x:323.5,y:150.95},0).wait(1));

	// PlayerFrontLimb_mc
	this.instance_1 = new lib.PlayerFrontLimb_mc();
	this.instance_1.setTransform(212.1,290.2,0.9999,0.9999,0,0,0,21.7,20.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({regX:24,regY:22,scaleX:1,scaleY:1,rotation:-1.1807,x:214.8,y:291.35},0).wait(1).to({rotation:-2.3615,x:215.2,y:291.3},0).wait(1).to({scaleX:0.9999,scaleY:0.9999,rotation:-3.5422,x:215.6,y:291.2},0).wait(1).to({rotation:-4.7229,x:215.95,y:291.15},0).wait(1).to({scaleX:1,scaleY:1,rotation:-5.9037,x:216.35},0).wait(1).to({scaleX:0.9999,scaleY:0.9999,rotation:-7.0844,x:216.8,y:291.1},0).wait(1).to({scaleX:1,scaleY:1,rotation:-8.2651,x:217.2,y:291},0).wait(1).to({rotation:-9.4459,x:217.6,y:290.95},0).wait(1).to({scaleX:0.9999,scaleY:0.9999,rotation:-10.6266,x:218,y:290.9},0).wait(1).to({scaleX:1,scaleY:1,rotation:-11.8073,x:218.4},0).wait(1).to({scaleX:0.9999,scaleY:0.9999,rotation:-12.9881,x:218.85,y:290.85},0).wait(1).to({scaleX:1,scaleY:1,rotation:-14.1688,x:219.2,y:290.8},0).wait(1).to({rotation:-15.3495,x:219.6,y:290.7},0).wait(1).to({scaleX:0.9999,scaleY:0.9999,rotation:-16.5302,x:220,y:290.65},0).wait(1).to({scaleX:1,scaleY:1,rotation:-17.711,x:220.4,y:290.6},0).wait(1).to({scaleX:0.9999,scaleY:0.9999,rotation:-18.8917,x:220.75,y:290.55},0).wait(1).to({scaleX:1,scaleY:1,rotation:-20.0724,x:221.2,y:290.5},0).wait(1).to({scaleX:0.9999,scaleY:0.9999,rotation:-21.2532,x:221.5,y:290.45},0).wait(1).to({scaleX:1,scaleY:1,rotation:-22.4339,x:222},0).wait(1).to({scaleX:0.9999,scaleY:0.9999,rotation:-23.6146,x:222.35,y:290.35},0).wait(1).to({rotation:-24.7954,x:222.75,y:290.3},0).wait(1).to({rotation:-25.9761,x:223.1},0).wait(1).to({rotation:-27.1568,x:223.5,y:290.15},0).wait(1).to({rotation:-28.3376,x:223.85,y:290.1},0).wait(1).to({rotation:-29.5183,x:224.3},0).wait(1).to({rotation:-30.699,x:224.7,y:290},0).wait(1).to({rotation:-31.8798,x:225.05},0).wait(1).to({rotation:-33.0605,x:225.4,y:289.9},0).wait(1).to({rotation:-34.2412,x:225.8},0).wait(1).to({rotation:-35.422,x:226.15,y:289.85},0).wait(1).to({rotation:-36.6027,x:226.5,y:289.75},0).wait(1).to({rotation:-37.7834,x:226.9,y:289.7},0).wait(1).to({rotation:-38.9642,x:227.3,y:289.65},0).wait(1).to({rotation:-40.1449,x:227.7,y:289.6},0).wait(1).to({rotation:-41.3256,x:228.05,y:289.5},0).wait(1).to({rotation:-42.5063,x:228.4},0).wait(1).to({rotation:-43.6871,x:228.75,y:289.4},0).wait(1).to({rotation:-44.8678,x:229.1},0).wait(1).to({rotation:-46.0485,x:229.5,y:289.3},0).wait(1).to({rotation:-47.2293,x:229.9},0).wait(1).to({rotation:-48.41,x:230.25,y:289.25},0).wait(1).to({rotation:-49.5907,x:230.6,y:289.2},0).wait(1).to({rotation:-50.7715,x:231,y:289.1},0).wait(1).to({rotation:-51.9522,x:231.3,y:289.05},0).wait(1).to({rotation:-53.1329,x:231.7},0).wait(1).to({rotation:-54.3137,x:232.05,y:289},0).wait(1).to({rotation:-55.4944,x:232.45,y:288.9},0).wait(1));

	// PlayerFrontWing_mc
	this.instance_2 = new lib.PlayerFrontWing_mc();
	this.instance_2.setTransform(134.05,165.7,1,1,-15.7511,0,0,111.5,97.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({regX:116,regY:98.5,rotation:-15.1785,x:138.75,y:164.6},0).wait(1).to({rotation:-14.6055,x:138.9,y:164},0).wait(1).to({rotation:-14.0324,x:139.1,y:163.45},0).wait(1).to({rotation:-13.4593,x:139.25,y:162.95},0).wait(1).to({rotation:-12.8862,x:139.4,y:162.4},0).wait(1).to({rotation:-12.3132,x:139.55,y:161.85},0).wait(1).to({rotation:-11.7401,x:139.7,y:161.3},0).wait(1).to({rotation:-11.167,x:139.9,y:160.75},0).wait(1).to({rotation:-10.5939,x:140,y:160.1},0).wait(1).to({rotation:-10.0209,x:140.25,y:159.6},0).wait(1).to({rotation:-9.4478,x:140.4,y:159.05},0).wait(1).to({rotation:-8.8747,x:140.55,y:158.5},0).wait(1).to({rotation:-8.3017,x:140.7,y:157.95},0).wait(1).to({rotation:-7.7286,x:140.85,y:157.4},0).wait(1).to({rotation:-7.1555,x:141,y:156.85},0).wait(1).to({rotation:-6.5824,x:141.2,y:156.3},0).wait(1).to({rotation:-6.0094,x:141.3,y:155.75},0).wait(1).to({rotation:-5.4363,x:141.55,y:155.2},0).wait(1).to({rotation:-4.8632,x:141.7,y:154.65},0).wait(1).to({rotation:-4.2902,x:141.8,y:154.05},0).wait(1).to({rotation:-3.7171,x:142,y:153.55},0).wait(1).to({rotation:-3.144,x:142.1,y:153},0).wait(1).to({rotation:-2.5709,x:142.3,y:152.45},0).wait(1).to({rotation:-1.9979,x:142.5,y:151.9},0).wait(1).to({rotation:-1.4248,x:142.6,y:151.3},0).wait(1).to({rotation:-0.8517,x:142.75,y:150.8},0).wait(1).to({rotation:-0.2786,x:142.95,y:150.25},0).wait(1).to({rotation:0.2944,x:143.1,y:149.7},0).wait(1).to({rotation:0.8675,x:143.25,y:149.15},0).wait(1).to({rotation:1.4406,x:143.35,y:148.55},0).wait(1).to({rotation:2.0136,x:143.6,y:148},0).wait(1).to({rotation:2.5867,x:143.7,y:147.5},0).wait(1).to({rotation:3.1598,x:143.8,y:146.95},0).wait(1).to({rotation:3.7329,x:144,y:146.35},0).wait(1).to({rotation:4.3059,x:144.15,y:145.8},0).wait(1).to({rotation:4.879,x:144.3,y:145.25},0).wait(1).to({rotation:5.4521,x:144.45,y:144.7},0).wait(1).to({rotation:6.0251,x:144.6,y:144.1},0).wait(1).to({rotation:6.5982,x:144.8,y:143.6},0).wait(1).to({rotation:7.1713,x:144.9,y:143.1},0).wait(1).to({rotation:7.7444,x:145.1,y:142.5},0).wait(1).to({rotation:8.3174,x:145.25,y:141.95},0).wait(1).to({rotation:8.8905,x:145.4,y:141.4},0).wait(1).to({rotation:9.4636,x:145.5,y:140.8},0).wait(1).to({rotation:10.0367,x:145.65,y:140.25},0).wait(1).to({rotation:10.6097,x:145.8,y:139.7},0).wait(1).to({rotation:11.1828,x:145.95,y:139.2},0).wait(1));

	// PlayerBody_mc
	this.instance_3 = new lib.PlayerBody_mc();
	this.instance_3.setTransform(190.6,224.2,1,1,-0.3121,0,0,146.6,96.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1).to({regX:146.5,regY:96,rotation:-0.5248,x:190.45,y:223.75},0).wait(1).to({rotation:-0.7366},0).wait(1).to({rotation:-0.9484,y:223.8},0).wait(1).to({scaleX:1.0001,scaleY:1.0001,rotation:-1.1602},0).wait(1).to({scaleX:1,scaleY:1,rotation:-1.372},0).wait(1).to({rotation:-1.5838,y:223.75},0).wait(1).to({rotation:-1.7956},0).wait(1).to({rotation:-2.0074,x:190.4},0).wait(1).to({scaleX:1.0001,scaleY:1.0001,rotation:-2.2192,x:190.45,y:223.8},0).wait(1).to({scaleX:1,scaleY:1,rotation:-2.4311,x:190.4},0).wait(1).to({rotation:-2.6429,x:190.45},0).wait(1).to({rotation:-2.8547},0).wait(1).to({rotation:-3.0665,y:223.75},0).wait(1).to({scaleX:1.0001,scaleY:1.0001,rotation:-3.2783},0).wait(1).to({scaleX:1,scaleY:1,rotation:-3.4901,y:223.8},0).wait(1).to({rotation:-3.7019},0).wait(1).to({scaleX:1.0001,scaleY:1.0001,rotation:-3.9137,x:190.4},0).wait(1).to({rotation:-4.1255,y:223.75},0).wait(1).to({scaleX:1,scaleY:1,rotation:-4.3373,x:190.45,y:223.8},0).wait(1).to({rotation:-4.5491,x:190.4},0).wait(1).to({rotation:-4.7609},0).wait(1).to({scaleX:1.0001,scaleY:1.0001,rotation:-4.9727},0).wait(1).to({scaleX:1,scaleY:1,rotation:-5.1845,y:223.75},0).wait(1).to({rotation:-5.3963,x:190.45,y:223.8},0).wait(1).to({rotation:-5.6082},0).wait(1).to({scaleX:1.0001,scaleY:1.0001,rotation:-5.82},0).wait(1).to({scaleX:1,scaleY:1,rotation:-6.0318,y:223.75},0).wait(1).to({rotation:-6.2436,y:223.8},0).wait(1).to({rotation:-6.4554,x:190.4},0).wait(1).to({scaleX:1.0001,scaleY:1.0001,rotation:-6.6672},0).wait(1).to({scaleX:1,scaleY:1,rotation:-6.879},0).wait(1).to({rotation:-7.0908,y:223.75},0).wait(1).to({rotation:-7.3026,y:223.8},0).wait(1).to({rotation:-7.5144},0).wait(1).to({scaleX:1.0001,scaleY:1.0001,rotation:-7.7262,x:190.35},0).wait(1).to({scaleX:1,scaleY:1,rotation:-7.938,x:190.4},0).wait(1).to({rotation:-8.1498,x:190.35,y:223.85},0).wait(1).to({rotation:-8.3616,x:190.4,y:223.8},0).wait(1).to({scaleX:1.0001,scaleY:1.0001,rotation:-8.5734,x:190.35},0).wait(1).to({scaleX:1,scaleY:1,rotation:-8.7853,x:190.4,y:223.85},0).wait(1).to({rotation:-8.9971,y:223.8},0).wait(1).to({rotation:-9.2089,x:190.35},0).wait(1).to({rotation:-9.4207,x:190.4,y:223.75},0).wait(1).to({rotation:-9.6325,y:223.8},0).wait(1).to({rotation:-9.8443},0).wait(1).to({scaleX:1.0001,scaleY:1.0001,rotation:-10.0561},0).wait(1).to({rotation:-10.2679,x:190.35},0).wait(1));

	// PlayerBackLimb_mc
	this.instance_4 = new lib.PlayerBackLimb_mc();
	this.instance_4.setTransform(229.5,283.6,1,1,-9.2847,0,0,23.4,21.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1).to({regX:26,regY:23.5,rotation:-10.5622,x:232.65,y:285.3},0).wait(1).to({rotation:-11.8387,x:232.9,y:285.25},0).wait(1).to({rotation:-13.1153,x:233.2,y:285.3},0).wait(1).to({rotation:-14.3919,x:233.5,y:285.25},0).wait(1).to({rotation:-15.6685,x:233.75,y:285.3},0).wait(1).to({rotation:-16.945,x:234,y:285.25},0).wait(1).to({rotation:-18.2216,x:234.3,y:285.2},0).wait(1).to({rotation:-19.4982,x:234.55},0).wait(1).to({rotation:-20.7748,x:234.85,y:285.25},0).wait(1).to({rotation:-22.0514,x:235.05},0).wait(1).to({rotation:-23.3279,x:235.3},0).wait(1).to({rotation:-24.6045,x:235.65,y:285.2},0).wait(1).to({rotation:-25.8811,x:235.85},0).wait(1).to({rotation:-27.1577,x:236.15},0).wait(1).to({rotation:-28.4342,x:236.4,y:285.15},0).wait(1).to({rotation:-29.7108,x:236.65},0).wait(1).to({rotation:-30.9874,x:236.9},0).wait(1).to({rotation:-32.264,x:237.15,y:285.1},0).wait(1).to({rotation:-33.5405,x:237.4,y:285.15},0).wait(1).to({rotation:-34.8171,x:237.6},0).wait(1).to({rotation:-36.0937,x:237.9},0).wait(1).to({rotation:-37.3703,x:238.1,y:285.1},0).wait(1).to({rotation:-38.6469,x:238.4},0).wait(1).to({rotation:-39.9234,x:238.65,y:285.05},0).wait(1).to({rotation:-41.2,x:238.85},0).wait(1).to({rotation:-42.4766,x:239.1,y:285.1},0).wait(1).to({rotation:-43.7532,x:239.35,y:285},0).wait(1).to({rotation:-45.0297,x:239.5},0).wait(1).to({rotation:-46.3063,x:239.8,y:285.05},0).wait(1).to({rotation:-47.5829,x:240.05,y:285},0).wait(1).to({rotation:-48.8595,x:240.25,y:284.95},0).wait(1).to({rotation:-50.136,x:240.45,y:285},0).wait(1).to({rotation:-51.4126,x:240.65},0).wait(1).to({rotation:-52.6892,x:240.9,y:284.95},0).wait(1).to({rotation:-53.9658,x:241.15},0).wait(1).to({rotation:-55.2424,x:241.35},0).wait(1).to({rotation:-56.5189,x:241.6,y:284.9},0).wait(1).to({rotation:-57.7955,x:241.8},0).wait(1).to({rotation:-59.0721,x:242,y:284.95},0).wait(1).to({rotation:-60.3487,x:242.2},0).wait(1).to({rotation:-61.6252,x:242.45,y:284.9},0).wait(1).to({rotation:-62.9018,x:242.65},0).wait(1).to({rotation:-64.1784,x:242.85,y:284.95},0).wait(1).to({rotation:-65.455,x:243.1,y:284.9},0).wait(1).to({rotation:-66.7315,x:243.25},0).wait(1).to({rotation:-68.0081,x:243.5},0).wait(1).to({rotation:-69.2847,x:243.7},0).wait(1));

	// PlayerBackWing_mc
	this.instance_5 = new lib.PlayerBackWing_mc();
	this.instance_5.setTransform(135.5,144.35,1,1,-20.9607,0,0,84.3,112.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1).to({regX:97.5,regY:114.5,rotation:-20.4203,x:148.9,y:141.65},0).wait(1).to({rotation:-19.8793,x:149.2,y:141.55},0).wait(1).to({rotation:-19.3384,x:149.45,y:141.4},0).wait(1).to({rotation:-18.7975,x:149.75,y:141.3},0).wait(1).to({rotation:-18.2565,x:150,y:141.15},0).wait(1).to({rotation:-17.7156,x:150.3,y:141},0).wait(1).to({rotation:-17.1746,x:150.55,y:140.85},0).wait(1).to({rotation:-16.6337,x:150.75,y:140.75},0).wait(1).to({rotation:-16.0928,x:151.1,y:140.6},0).wait(1).to({rotation:-15.5518,x:151.35,y:140.45},0).wait(1).to({rotation:-15.0109,x:151.6,y:140.35},0).wait(1).to({rotation:-14.47,x:151.85,y:140.25},0).wait(1).to({rotation:-13.929,x:152.15,y:140.15},0).wait(1).to({rotation:-13.3881,x:152.4,y:140},0).wait(1).to({rotation:-12.8472,x:152.65,y:139.85},0).wait(1).to({rotation:-12.3062,x:152.9,y:139.7},0).wait(1).to({rotation:-11.7653,x:153.2,y:139.6},0).wait(1).to({rotation:-11.2243,x:153.45,y:139.45},0).wait(1).to({rotation:-10.6834,x:153.7,y:139.35},0).wait(1).to({rotation:-10.1425,x:153.95,y:139.25},0).wait(1).to({rotation:-9.6015,x:154.25,y:139.1},0).wait(1).to({rotation:-9.0606,x:154.5,y:138.95},0).wait(1).to({rotation:-8.5197,x:154.7,y:138.85},0).wait(1).to({rotation:-7.9787,x:154.95,y:138.7},0).wait(1).to({rotation:-7.4378,x:155.2,y:138.6},0).wait(1).to({rotation:-6.8969,x:155.45,y:138.45},0).wait(1).to({rotation:-6.3559,x:155.75,y:138.35},0).wait(1).to({rotation:-5.815,x:155.95,y:138.15},0).wait(1).to({rotation:-5.274,x:156.2,y:138.05},0).wait(1).to({rotation:-4.7331,x:156.4,y:137.95},0).wait(1).to({rotation:-4.1922,x:156.65,y:137.8},0).wait(1).to({rotation:-3.6512,x:156.95,y:137.7},0).wait(1).to({rotation:-3.1103,x:157.15,y:137.55},0).wait(1).to({rotation:-2.5694,x:157.4,y:137.45},0).wait(1).to({rotation:-2.0284,x:157.65,y:137.35},0).wait(1).to({rotation:-1.4875,x:157.85,y:137.15},0).wait(1).to({rotation:-0.9466,x:158.15,y:137.1},0).wait(1).to({rotation:-0.4056,x:158.35,y:136.9},0).wait(1).to({rotation:0.1353,x:158.6,y:136.8},0).wait(1).to({rotation:0.6763,x:158.8,y:136.7},0).wait(1).to({rotation:1.2172,x:159.05,y:136.5},0).wait(1).to({rotation:1.7581,x:159.25,y:136.4},0).wait(1).to({rotation:2.2991,x:159.45,y:136.25},0).wait(1).to({rotation:2.84,x:159.75,y:136.15},0).wait(1).to({rotation:3.3809,x:159.95,y:136},0).wait(1).to({rotation:3.9219,x:160.1,y:135.9},0).wait(1).to({rotation:4.4628,x:160.4,y:135.75},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0.2,0,376.1,344.4);


(lib.Player_mc = function(mode,startPosition,loop,reversed) {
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
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(6));

	// PlayerGlidingAnim_mc
	this.instance = new lib.PlayerFallingAnim_mc();
	this.instance.setTransform(0.35,0.05,1,1,0,0,0,188.2,160.3);

	this.instance_1 = new lib.PlayerGlidingAnim_mc();
	this.instance_1.setTransform(0.15,-0.55,0.9879,0.9835,0,0,0,172.8,148.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(5));
	this.instance_1.addEventListener("tick", AdobeAn.handleFilterCache);

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-187.6,-160.2,376,320.6);


// stage content:
(lib.mattoon_GlidingCrow_GameLab_W10_fixed = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0,1,2];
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
		var playerVelocity = 0;
		var stageGravity = 2;
		
		var score = 0;
		
		
		this.addEventListener("tick", update.bind(this));
		
		function update()
		{
			gravity();
			collision();
			scoreUpdate();
		}
		
		function gravity()
		{
			exportRoot.Player.y += playerVelocity;
			playerVelocity += stageGravity;
			if(exportRoot.Player.y > 1350)
			{
				exportRoot.gotoAndStop(2);
			}
		}
		
		function collision()
		{
			var pt = exportRoot.Player.localToLocal(0,0, exportRoot.MovingObstacles.MovingObstacle);
			if(exportRoot.MovingObstacles.MovingObstacle.hitTest(pt.x,pt.y))
			{
				console.log("hit");
				exportRoot.gotoAndStop(2);
			}
		}
		
		function scoreUpdate()
		{
			var pt = exportRoot.Player.localToLocal(0,0, exportRoot.MovingObstacles.ScoreGate);
			if(exportRoot.MovingObstacles.ScoreGate.hitTest(pt.x,pt.y))
			{
				score++;
				exportRoot.Scoretext.text = score;
			}
		}
		
		this.addEventListener("click", upAndAway.bind(this));
		
		function upAndAway()
		{
			playerVelocity = -23;
			exportRoot.Player.gotoAndPlay(1);
		}
	}
	this.frame_2 = function() {
		this.addEventListener("click", resetgame.bind(this));
		
		function resetgame()
		{
			window.location.reload(true);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1).call(this.frame_1).wait(1).call(this.frame_2).wait(1));

	// Screen
	this.StartGame = new lib.StartGame_btn();
	this.StartGame.name = "StartGame";
	this.StartGame.setTransform(387.75,587.05,1,1,0,0,0,230,65.7);
	new cjs.ButtonHelper(this.StartGame, 0, 1, 1);

	this.instance = new lib.PlayerFallingAnim_mc();
	this.instance.setTransform(403.1,727.25,1,1,0,0,0,188.2,160.3);

	this.text = new cjs.Text("Game Over!", "91px 'Arial'", "#333333");
	this.text.lineHeight = 104;
	this.text.lineWidth = 489;
	this.text.parent = this;
	this.text.setTransform(175.25,395.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.StartGame}]}).to({state:[]},1).to({state:[{t:this.text},{t:this.instance}]},1).wait(1));

	// Scoretext
	this.Scoretext = new cjs.Text("0", "59px 'Arial'", "#333333");
	this.Scoretext.name = "Scoretext";
	this.Scoretext.lineHeight = 68;
	this.Scoretext.lineWidth = 90;
	this.Scoretext.parent = this;
	this.Scoretext.setTransform(646.7,36.2);

	this.text_1 = new cjs.Text("Score", "59px 'Arial'", "#333333");
	this.text_1.lineHeight = 68;
	this.text_1.lineWidth = 151;
	this.text_1.parent = this;
	this.text_1.setTransform(480.7,36.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.text_1},{t:this.Scoretext}]},1).wait(2));

	// Player_mc
	this.Player = new lib.Player_mc();
	this.Player.name = "Player";
	this.Player.setTransform(367.75,298.75,0.6153,0.6153,0,0,0,188.2,394.4);
	this.Player._off = true;

	this.timeline.addTween(cjs.Tween.get(this.Player).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// Moving_Obstacles
	this.MovingObstacles = new lib.MovingObstacles_mc();
	this.MovingObstacles.name = "MovingObstacles";
	this.MovingObstacles.setTransform(907.85,641.95,1,1,0,0,0,95.5,640);
	this.MovingObstacles._off = true;

	this.timeline.addTween(cjs.Tween.get(this.MovingObstacles).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// Background
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#93C8E3").s().p("Eg8ABj/MAAAjH9MB4BAAAMAAADH9g");
	this.shape.setTransform(384.2,640.225);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1).to({_off:false},0).wait(2));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(384.1,-276,818.6999999999999,2405.4);
// library properties:
lib.properties = {
	id: '52E94945F3DD4050B5B45277ED66F639',
	width: 768,
	height: 1280,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/mattoon_GlidingCrow_GameLab_W10_fixed_atlas_1.png?1797430876176", id:"mattoon_GlidingCrow_GameLab_W10_fixed_atlas_1"}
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
an.compositions['52E94945F3DD4050B5B45277ED66F639'] = {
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