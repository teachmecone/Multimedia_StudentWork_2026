(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"mattoonknox_10741_1346706_mattoon_PeppersSporeventure_GameLab_W11_atlas_1", frames: [[0,770,154,224],[593,770,176,187],[0,0,1024,768],[156,770,435,76],[771,770,111,81],[771,853,111,80],[931,847,18,73],[884,928,57,50],[884,847,45,79],[884,770,54,75]]}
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



(lib.Body = function() {
	this.initialize(ss["mattoonknox_10741_1346706_mattoon_PeppersSporeventure_GameLab_W11_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.Hat = function() {
	this.initialize(ss["mattoonknox_10741_1346706_mattoon_PeppersSporeventure_GameLab_W11_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.Layer1 = function() {
	this.initialize(ss["mattoonknox_10741_1346706_mattoon_PeppersSporeventure_GameLab_W11_atlas_1"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.Layer1_1 = function() {
	this.initialize(ss["mattoonknox_10741_1346706_mattoon_PeppersSporeventure_GameLab_W11_atlas_1"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.Layer1_2 = function() {
	this.initialize(ss["mattoonknox_10741_1346706_mattoon_PeppersSporeventure_GameLab_W11_atlas_1"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.Layer2 = function() {
	this.initialize(ss["mattoonknox_10741_1346706_mattoon_PeppersSporeventure_GameLab_W11_atlas_1"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.Leftarm = function() {
	this.initialize(ss["mattoonknox_10741_1346706_mattoon_PeppersSporeventure_GameLab_W11_atlas_1"]);
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.Leftfoot = function() {
	this.initialize(ss["mattoonknox_10741_1346706_mattoon_PeppersSporeventure_GameLab_W11_atlas_1"]);
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.Rightarm = function() {
	this.initialize(ss["mattoonknox_10741_1346706_mattoon_PeppersSporeventure_GameLab_W11_atlas_1"]);
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.Rightfoot = function() {
	this.initialize(ss["mattoonknox_10741_1346706_mattoon_PeppersSporeventure_GameLab_W11_atlas_1"]);
	this.gotoAndStop(9);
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


(lib.PurpleMushroomPepperpsd = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Right_arm
	this.instance = new lib.Rightarm();
	this.instance.setTransform(128,331);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Right_foot
	this.instance_1 = new lib.Rightfoot();
	this.instance_1.setTransform(151,373);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Hat
	this.instance_2 = new lib.Hat();
	this.instance_2.setTransform(99,134);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Body
	this.instance_3 = new lib.Body();
	this.instance_3.setTransform(112,188);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Left_arm
	this.instance_4 = new lib.Leftarm();
	this.instance_4.setTransform(260,298);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Left_foot
	this.instance_5 = new lib.Leftfoot();
	this.instance_5.setTransform(206,392);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(99,134,179,314);


(lib.HitBox_btn = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(3,1,1).p("ACNAAQAAA7gpApQgpApg7AAQg6AAgpgpQgpgpAAg7QAAg6ApgpQApgpA6AAQA7AAApApQApApAAA6g");
	this.shape.setTransform(0,-14.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#3300FF").s().p("AhjBkQgpgpAAg7QAAg6ApgpQAqgpA5AAQA7AAApApQApApAAA6QAAA7gpApQgpApg7AAQg5AAgqgpg");
	this.shape_1.setTransform(0,-14.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-15.6,-29.7,31.2,31.2);


(lib.Ground_mc = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Layer1_1();
	this.instance.setTransform(288,-639);

	this.instance_1 = new lib.Layer1_1();
	this.instance_1.setTransform(-303,-519);

	this.instance_2 = new lib.Layer1_1();
	this.instance_2.setTransform(-723,-233);

	this.instance_3 = new lib.Layer1_1();
	this.instance_3.setTransform(-206,-71);

	this.instance_4 = new lib.Layer1_1();
	this.instance_4.setTransform(288,-233);

	this.instance_5 = new lib.Layer1_1();
	this.instance_5.setTransform(868,-367);

	this.instance_6 = new lib.Layer1_1();
	this.instance_6.setTransform(1406,-75);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Ground_mc, new cjs.Rectangle(-723,-639,2564,644), null);


(lib.Enemy_mc = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Layer1_2();
	this.instance.setTransform(-58,-90);

	this.instance_1 = new lib.Layer2();
	this.instance_1.setTransform(-58,-90);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},4).to({state:[{t:this.instance}]},5).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-58,-90,111,81);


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

	// Body
	this.instance = new lib.PurpleMushroomPepperpsd("synched",0);
	this.instance.setTransform(-5.75,-86.1,0.5812,0.5812,0,0,0,188.3,290.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Player_mc, new cjs.Rectangle(-57.6,-177.2,104,182.5), null);


(lib.Enemies_mc = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Enemy02
	this.Enemy02 = new lib.Enemy_mc();
	this.Enemy02.name = "Enemy02";
	this.Enemy02.setTransform(-537.4,-498.65,1,1,0,0,0,0,-58.5);

	this.timeline.addTween(cjs.Tween.get(this.Enemy02).wait(1).to({regX:-2.5,regY:-49.5,x:-546.6,y:-489.65},0).wait(1).to({x:-553.3},0).wait(1).to({x:-560.05},0).wait(1).to({x:-566.75},0).wait(1).to({x:-573.5},0).wait(1).to({x:-580.2},0).wait(1).to({x:-586.95},0).wait(1).to({x:-593.65},0).wait(1).to({x:-600.4},0).wait(1).to({x:-607.1},0).wait(1).to({x:-613.85},0).wait(1).to({x:-620.55},0).wait(1).to({x:-627.3},0).wait(1).to({x:-634},0).wait(1).to({x:-640.75},0).wait(1).to({x:-647.45},0).wait(1).to({x:-654.2},0).wait(1).to({x:-660.9},0).wait(1).to({x:-667.65},0).wait(1).to({x:-674.35},0).wait(1).to({x:-681.1},0).wait(1).to({x:-687.8},0).wait(1).to({x:-694.55},0).wait(1).to({x:-701.25},0).wait(1).to({x:-708},0).wait(1).to({x:-714.7},0).wait(1).to({x:-721.45},0).wait(1).to({x:-728.15},0).wait(1).to({x:-734.9},0).wait(1).to({x:-741.6},0).wait(1).to({x:-748.35},0).wait(1).to({x:-755.05},0).wait(1).to({x:-761.8},0).wait(1).to({x:-768.5},0).wait(1).to({x:-775.25},0).wait(1).to({x:-781.95},0).wait(1).to({x:-788.7},0).wait(1).to({x:-795.4},0).wait(1).to({x:-802.15},0).wait(1).to({x:-808.85},0).wait(1).to({x:-815.6},0).wait(1).to({x:-822.3},0).wait(1).to({x:-829.05},0).wait(1).to({x:-835.75},0).wait(1).to({x:-842.5},0).wait(1).to({x:-849.2},0).wait(1).to({x:-855.95},0).wait(1).to({x:-849.35},0).wait(1).to({x:-842.75},0).wait(1).to({x:-836.15},0).wait(1).to({x:-829.6},0).wait(1).to({x:-823},0).wait(1).to({x:-816.4},0).wait(1).to({x:-809.85},0).wait(1).to({x:-803.25},0).wait(1).to({x:-796.65},0).wait(1).to({x:-790.1},0).wait(1).to({x:-783.5},0).wait(1).to({x:-776.9},0).wait(1).to({x:-770.35},0).wait(1).to({x:-763.75},0).wait(1).to({x:-757.15},0).wait(1).to({x:-750.6},0).wait(1).to({x:-744},0).wait(1).to({x:-737.4},0).wait(1).to({x:-730.8},0).wait(1).to({x:-724.25},0).wait(1).to({x:-717.65},0).wait(1).to({x:-711.05},0).wait(1).to({x:-704.5},0).wait(1).to({x:-697.9},0).wait(1).to({x:-691.3},0).wait(1).to({x:-684.75},0).wait(1).to({x:-678.15},0).wait(1).to({x:-671.55},0).wait(1).to({x:-665},0).wait(1).to({x:-658.4},0).wait(1).to({x:-651.8},0).wait(1).to({x:-645.25},0).wait(1).to({x:-638.65},0).wait(1).to({x:-632.05},0).wait(1).to({x:-625.45},0).wait(1).to({x:-618.9},0).wait(1).to({x:-612.3},0).wait(1).to({x:-605.7},0).wait(1).to({x:-599.15},0).wait(1).to({x:-592.55},0).wait(1).to({x:-585.95},0).wait(1).to({x:-579.4},0).wait(1).to({x:-572.8},0).wait(1).to({x:-566.2},0).wait(1).to({x:-559.65},0).wait(1).to({x:-553.05},0).wait(1).to({x:-546.45},0).wait(1).to({x:-539.9},0).wait(1));

	// Enemy03
	this.Enemy03 = new lib.Enemy_mc();
	this.Enemy03.name = "Enemy03";
	this.Enemy03.setTransform(855.85,-58.5,1,1,0,0,0,0,-58.5);

	this.timeline.addTween(cjs.Tween.get(this.Enemy03).wait(1).to({regX:-2.5,regY:-49.5,x:860.1,y:-49.5},0).wait(1).to({x:866.9},0).wait(1).to({x:873.65},0).wait(1).to({x:880.45},0).wait(1).to({x:887.2},0).wait(1).to({x:894},0).wait(1).to({x:900.75},0).wait(1).to({x:907.55},0).wait(1).to({x:914.3},0).wait(1).to({x:921.1},0).wait(1).to({x:927.85},0).wait(1).to({x:934.65},0).wait(1).to({x:941.4},0).wait(1).to({x:948.2},0).wait(1).to({x:954.95},0).wait(1).to({x:961.75},0).wait(1).to({x:968.55},0).wait(1).to({x:975.3},0).wait(1).to({x:982.1},0).wait(1).to({x:988.85},0).wait(1).to({x:995.65},0).wait(1).to({x:1002.4},0).wait(1).to({x:1009.2},0).wait(1).to({x:1015.95},0).wait(1).to({x:1022.75},0).wait(1).to({x:1029.5},0).wait(1).to({x:1036.3},0).wait(1).to({x:1043.05},0).wait(1).to({x:1049.85},0).wait(1).to({x:1056.6},0).wait(1).to({x:1063.4},0).wait(1).to({x:1070.2},0).wait(1).to({x:1076.95},0).wait(1).to({x:1083.75},0).wait(1).to({x:1090.5},0).wait(1).to({x:1097.3},0).wait(1).to({x:1104.05},0).wait(1).to({x:1110.85},0).wait(1).to({x:1117.6},0).wait(1).to({x:1124.4},0).wait(1).to({x:1131.15},0).wait(1).to({x:1137.95},0).wait(1).to({x:1144.7},0).wait(1).to({x:1151.5},0).wait(1).to({x:1158.25},0).wait(1).to({x:1165.05},0).wait(1).to({x:1171.85},0).wait(1).to({x:1165.2},0).wait(1).to({x:1158.55},0).wait(1).to({x:1151.9},0).wait(1).to({x:1145.3},0).wait(1).to({x:1138.65},0).wait(1).to({x:1132},0).wait(1).to({x:1125.4},0).wait(1).to({x:1118.75},0).wait(1).to({x:1112.1},0).wait(1).to({x:1105.45},0).wait(1).to({x:1098.85},0).wait(1).to({x:1092.2},0).wait(1).to({x:1085.55},0).wait(1).to({x:1078.95},0).wait(1).to({x:1072.3},0).wait(1).to({x:1065.65},0).wait(1).to({x:1059},0).wait(1).to({x:1052.4},0).wait(1).to({x:1045.75},0).wait(1).to({x:1039.1},0).wait(1).to({x:1032.5},0).wait(1).to({x:1025.85},0).wait(1).to({x:1019.2},0).wait(1).to({x:1012.6},0).wait(1).to({x:1005.95},0).wait(1).to({x:999.3},0).wait(1).to({x:992.65},0).wait(1).to({x:986.05},0).wait(1).to({x:979.4},0).wait(1).to({x:972.75},0).wait(1).to({x:966.15},0).wait(1).to({x:959.5},0).wait(1).to({x:952.85},0).wait(1).to({x:946.2},0).wait(1).to({x:939.6},0).wait(1).to({x:932.95},0).wait(1).to({x:926.3},0).wait(1).to({x:919.7},0).wait(1).to({x:913.05},0).wait(1).to({x:906.4},0).wait(1).to({x:899.75},0).wait(1).to({x:893.15},0).wait(1).to({x:886.5},0).wait(1).to({x:879.85},0).wait(1).to({x:873.25},0).wait(1).to({x:866.6},0).wait(1).to({x:859.95},0).wait(1).to({x:853.35},0).wait(1));

	// Enemy01
	this.Enemy01 = new lib.Enemy_mc();
	this.Enemy01.name = "Enemy01";
	this.Enemy01.setTransform(-273.95,-212.55,1,1,0,0,0,0,-58.5);

	this.timeline.addTween(cjs.Tween.get(this.Enemy01).wait(1).to({regX:-2.5,regY:-49.5,x:-262.55,y:-203.55},0).wait(1).to({x:-248.7},0).wait(1).to({x:-234.85},0).wait(1).to({x:-221},0).wait(1).to({x:-207.15},0).wait(1).to({x:-193.25},0).wait(1).to({x:-179.4},0).wait(1).to({x:-165.55},0).wait(1).to({x:-151.7},0).wait(1).to({x:-137.85},0).wait(1).to({x:-123.95},0).wait(1).to({x:-110.1},0).wait(1).to({x:-96.25},0).wait(1).to({x:-82.4},0).wait(1).to({x:-68.55},0).wait(1).to({x:-54.7},0).wait(1).to({x:-40.8},0).wait(1).to({x:-26.95},0).wait(1).to({x:-13.1},0).wait(1).to({x:0.7},0).wait(1).to({x:14.55},0).wait(1).to({x:28.45},0).wait(1).to({x:42.3},0).wait(1).to({x:29},0).wait(1).to({x:15.7},0).wait(1).to({x:2.45},0).wait(1).to({x:-10.8},0).wait(1).to({x:-24.05},0).wait(1).to({x:-37.35},0).wait(1).to({x:-50.65},0).wait(1).to({x:-63.9},0).wait(1).to({x:-77.2},0).wait(1).to({x:-90.5},0).wait(1).to({x:-103.75},0).wait(1).to({x:-117.05},0).wait(1).to({x:-130.35},0).wait(1).to({x:-143.6},0).wait(1).to({x:-156.9},0).wait(1).to({x:-170.15},0).wait(1).to({x:-183.45},0).wait(1).to({x:-196.75},0).wait(1).to({x:-210},0).wait(1).to({x:-223.3},0).wait(1).to({x:-236.6},0).wait(1).to({x:-249.85},0).wait(1).to({x:-263.15},0).wait(1).to({x:-276.45},0).wait(1).to({x:-263.15},0).wait(1).to({x:-249.9},0).wait(1).to({x:-236.6},0).wait(1).to({x:-223.35},0).wait(1).to({x:-210.05},0).wait(1).to({x:-196.8},0).wait(1).to({x:-183.55},0).wait(1).to({x:-170.25},0).wait(1).to({x:-157},0).wait(1).to({x:-143.7},0).wait(1).to({x:-130.45},0).wait(1).to({x:-117.2},0).wait(1).to({x:-103.9},0).wait(1).to({x:-90.65},0).wait(1).to({x:-77.35},0).wait(1).to({x:-64.1},0).wait(1).to({x:-50.8},0).wait(1).to({x:-37.55},0).wait(1).to({x:-24.3},0).wait(1).to({x:-11},0).wait(1).to({x:2.2},0).wait(1).to({x:15.5},0).wait(1).to({x:28.75},0).wait(1).to({x:42.05},0).wait(1).to({x:28.75},0).wait(1).to({x:15.5},0).wait(1).to({x:2.2},0).wait(1).to({x:-11},0).wait(1).to({x:-24.3},0).wait(1).to({x:-37.55},0).wait(1).to({x:-50.8},0).wait(1).to({x:-64.1},0).wait(1).to({x:-77.35},0).wait(1).to({x:-90.65},0).wait(1).to({x:-103.9},0).wait(1).to({x:-117.2},0).wait(1).to({x:-130.45},0).wait(1).to({x:-143.7},0).wait(1).to({x:-157},0).wait(1).to({x:-170.25},0).wait(1).to({x:-183.55},0).wait(1).to({x:-196.8},0).wait(1).to({x:-210.05},0).wait(1).to({x:-223.35},0).wait(1).to({x:-236.6},0).wait(1).to({x:-249.9},0).wait(1).to({x:-263.15},0).wait(1).to({x:-276.45},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-911.4,-530.1,2138.8,521.1);


(lib.Background_mc = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Enemies
	this.Enemies = new lib.Enemies_mc();
	this.Enemies.name = "Enemies";
	this.Enemies.setTransform(1338.7,-99.05,0.9999,1,0,0,0,0,-278.5);

	this.timeline.addTween(cjs.Tween.get(this.Enemies).wait(1));

	// Ground
	this.Ground = new lib.Ground_mc();
	this.Ground.name = "Ground";
	this.Ground.setTransform(723.4,116.5,0.9999,0.9989,0,0,0,0,-116.4);

	this.timeline.addTween(cjs.Tween.get(this.Ground).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Background_mc, new cjs.Rectangle(0.5,-405.5,2563.7,643.3), null);


// stage content:
(lib.mattoonknox_10741_1346706_mattoon_PeppersSporeventure_GameLab_W11 = function(mode,startPosition,loop,reversed) {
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
		//input variables
		var rightPress = false;
		var leftPress = false;
		var spacePress = false;
		
		//player speed variables
		var xSpeed = 0;
		var xSpeedMulti = 15.5;
		var xSpeedDiv = 0.75;
		
		//player jump and gravity variables
		var ySpeed = 0;
		var pJumpMulti = 35;
		var gravityMulti = 2.5;
		var onGround = false;
		
		//enemy and score respositories
		var enemies = [this.Background.Enemies.Enemy01, this.Background.Enemies.Enemy02, 
		this.Background.Enemies.Enemy03];
		
		
		
		/////////Input Manager///////////
		window.addEventListener("keydown", keyPressedDown.bind(this));
		function keyPressedDown(event) 
		{
			if (event.key === "ArrowRight")
				rightPress = true;
			if (event.key === "ArrowLeft")
				leftPress = true;
			if (event.key === " ")
				spacePress = true;
		}
		
		window.addEventListener("keyup", keyPressedUp.bind(this));
		function keyPressedUp(event) 
		{
			if (event.key === "ArrowRight")
				rightPress = false;
			if (event.key === "ArrowLeft")
				leftPress = false;
			if (event.key === " ")
				spacePress = false;
		}
		
		////////Update Function/////////
		this.addEventListener("tick", update.bind(this));
		
		function update() 
		{
			movement();
			collision();
			killEnemy();
			killPlayer();
		}
		
		///////Move player/////////
		function movement() 
		{
			//if pressing arrow add to movement	
			if (rightPress)
				xSpeed += xSpeedMulti;
			if (leftPress)
				xSpeed -= xSpeedMulti;
			//add friction to come to stop
			xSpeed *= xSpeedDiv;
		
			//jumping
			if (spacePress && onGround) 
			{
				ySpeed = -pJumpMulti;
				onGround = false;
			}
		
			//gravity
			if (!onGround)
				ySpeed += gravityMulti;
		
			exportRoot.Background.x -= xSpeed;
			exportRoot.Background.y -= ySpeed;
		}
		
		/////Ground Detection////////
		function collision() {
			var pt = exportRoot.Player.localToLocal(0, 0, exportRoot.Background.Ground);
		
			if (exportRoot.Background.Ground.hitTest(pt.x, pt.y)) 
			{
				if (ySpeed > 0)
					ySpeed = 0;
				onGround = true;
			} 
			else
				onGround = false;
		}
		
		///kill the enemy/////
		function killEnemy() 
		{
			for(let i = 0; i < enemies.length; i++)
			{
				var pt = exportRoot.Player.localToLocal(0, 0, enemies[i]);
		
				if (enemies[i].hitTest(pt.x, pt.y)) 
				{
					enemies[i].x = -1000;
					enemies[i].y = -1000;
				} 
			}
		}
		
		////enemy kills player//////
		function killPlayer()
		{
			for(let i = 0; i < enemies.length; i++)
			{
				var pt = exportRoot.HitBox.localToLocal(0, 0, enemies[i]);
		
				if (enemies[i].hitTest(pt.x, pt.y)) 
				{
					exportRoot.Background.x = -250;
					exportRoot.Background.y = 530;
				} 
			}
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// Player
	this.Player = new lib.Player_mc();
	this.Player.name = "Player";
	this.Player.setTransform(490.75,569.15,1,1,0,0,0,0,-67.7);

	this.HitBox = new lib.HitBox_btn();
	this.HitBox.name = "HitBox";
	this.HitBox.setTransform(493.15,579.1,1,1,0,0,0,0,-14.1);
	new cjs.ButtonHelper(this.HitBox, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.HitBox},{t:this.Player}]}).wait(1));

	// Background
	this.Background = new lib.Background_mc();
	this.Background.name = "Background";
	this.Background.setTransform(473.4,649.4,1,1,0,0,0,723.4,116.4);

	this.timeline.addTween(cjs.Tween.get(this.Background).wait(1));

	// World_background
	this.instance = new lib.Layer1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(262.5,384,2051.7,386.79999999999995);
// library properties:
lib.properties = {
	id: 'BA97C935C822A4409624038131681C46',
	width: 1024,
	height: 768,
	fps: 24,
	color: "#99FFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/mattoonknox_10741_1346706_mattoon_PeppersSporeventure_GameLab_W11_atlas_1.png?1797431689303", id:"mattoonknox_10741_1346706_mattoon_PeppersSporeventure_GameLab_W11_atlas_1"}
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
an.compositions['BA97C935C822A4409624038131681C46'] = {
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