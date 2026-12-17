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
	this.text = new cjs.Text("Start", "94px 'Arial'");
	this.text.textAlign = "center";
	this.text.lineHeight = 107;
	this.text.lineWidth = 201;
	this.text.parent = this;
	this.text.setTransform(238.8,32.2);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(12,1,1).p("EgjSgNTMBGlAAAIAAanMhGlAAAg");
	this.shape.setTransform(225.85,85.15);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#66FF66").s().p("EgjSANTIAA6mMBGlAAAIAAamg");
	this.shape_1.setTransform(225.85,85.15);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-6,-6,463.7,182.3);


(lib.ScoreGate_mc = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#FFFFFF").ss(21,1,1).p("AAA8FMAAAA4L");
	this.shape.setTransform(0,179.75);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ScoreGate_mc, new cjs.Rectangle(-10.5,-10.5,21,380.5), null);


(lib.PlayerLimb_mc = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(9,1,1).p("Ar1AAIXrAA");
	this.shape.setTransform(75.825,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.PlayerLimb_mc, new cjs.Rectangle(-4.5,-4.5,160.7,9), null);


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
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CCCCFF").s().p("AkZVOQgygFgagGQgqgKgdgUQgugfgfhGQgihMgJhgQgHhOAJhlQAPipA1jNQAhh+BMjvIAtiNQAIgYAAgQQBhAsBuANQB1AOB1gXQBzgYBpg9IAlgWQAMAcAUAiIAwBNQAhA7AfBNQAUA0AdBbQBDDLAaB6QAnC3gLCXQgKCWhEBQQgkAqhDAkQihBYjhAPQgtADg0AAQiDAAi2gTgAgXhDQiLAAh8g1Qhmgrh9hiQgngegXgWQghgegUgfQgagmgRg0QgviMAkigQAhiUBeiFQBVh5B0hTQB6hXCJgeQBegUBBASIAcAIIAdAIIAdAEQASADALAEQAaAIAmAhICYB9QAuAmAVAWQBABEAmBuQAZBGAaCHQAIArADAXQAFAlgDAeQgDAsgWA5QgwB+hgBkQhgBkh8A1Qh8A0iIAAIgCAAgAAWpCQgJABgQAIQgeAPgKALIgJALQgFAHgEADIgMAJQgIAFgDAEQgHAHgBALQgBAKAEAJQAEAIAJAGQAJAFAJAAQAPgBAOgNQAGgFARgVQASgYAUAAQAIAAALAGQASAHAPALQAUANAJABQAMADALgIQALgHADgLQADgMgFgMQgFgMgLgFIgNgFIgOgDQgIgCghgTQgVgLgQAAIgFAAgAkxpwQgbAGgZAaQgjAjACAkQADAdAZAVQAOALARAFQARAGAQgEQATgGAWgUQAdgaAIgYQAGgSgEgUQgEgUgNgOQgNgOgTgGQgMgEgMAAIgOABgAE1qFQgRAHgMAOQgRAVABAeQABAdASATQATATAdADQAdACAWgRQARgOAHgXQAHgXgIgWQgHgVgTgPQgUgOgWgBQAAAAAAABQAAAAgBABQAAAAAAAAQgBABAAAAQgBAAgBAAQAAAAgBAAQAAAAgBAAQgBAAAAAAIgFgBQgHAAgJAEg");
	this.shape.setTransform(76.5276,145.2032);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AjdWhQhLgGgrgKQhAgNgugbQg3ghgog6Qglg1gUhDQgehpALifQAMizA1jZQAgiGBNj+IA0iqQAIgbAMgNQgjgTgpgbQh1hMhDhFQhahcgahlQgKgmgEgxQgCgfAAg6QgBhhALgyQAKgvAbg7QA2h5BMhlQBRhqBlhKQBqhOB7goQB/goB9AHQBbAHA3AhQARAKAVASIAjAgQAQAOBsBRQBMA5AnAvQA2BBAjBiQAWA9AcB5QAWBfADAwQAIBxgwBzQgsBrhUBaQgpAsgtAkQDQFkBTGUQAfCVACB2QAECRgmB3QgXBHgiAoQgeAjgyAfQijBnjmAcQhZALhsAAQhoAAh6gLgAlGgPIgtCOQhMDuggB/Qg1DNgPCoQgJBlAHBOQAJBhAhBLQAfBGAvAgQAcATAqAKQAbAGAyAGQD9AaCcgKQDigPChhYQBCglAlgqQBEhPAKiXQALiXgni2Qgbh6hCjMQgehagUg0QgehOgig6IgvhOQgUgigMgcIgmAXQhpA8hzAYQh0AXh2gOQhtgMhigtQAAAQgIAYgAhh1VQiIAdh6BYQh0BShWB6QheCEghCUQgjChAuCLQARA0AaAnQAVAeAgAeQAYAWAmAeQB+BiBlArQB8A2CLAAQCKAAB8g1QB9g1BghjQBghkAwh/QAWg4ADgtQACgdgEglQgDgXgJgrQgaiHgYhGQgnhvhAhDQgVgXgugmIiXh9QgngggZgJQgLgEgSgCIgegFIgcgHIgcgJQgfgIgkAAQgrAAgyALgAhOnFQgJgFgEgJQgEgJACgKQABgKAGgHQAEgEAIgGIALgIQAEgEAFgHIAJgKQAKgLAegQQAQgIAJgBQASgCAYAOQAhASAJADIANADIANAEQALAGAFALQAGAMgEAMQgDAMgLAHQgLAHgMgCQgIgBgUgOQgQgKgRgIQgLgFgJAAQgTgBgTAZQgQAUgGAGQgPANgOAAIgCAAQgIAAgJgFgAlNnGQgRgFgOgMQgYgVgDgdQgDgjAjgjQAZgaAbgGQATgEATAGQAUAHAMAOQANAOAEAUQAEATgGATQgIAYgcAaQgWAUgTAFQgHACgHAAQgJAAgLgDgAFKn3QgdgCgTgTQgTgUgBgdQgBgdARgVQANgOAQgIQANgFAIACQABABABAAQAAAAABAAQABAAAAAAQABAAAAgBQABAAAAAAQABAAAAgBQAAAAAAgBQABAAgBgBQAXABATAPQAUAOAHAWQAHAVgGAXQgHAXgSAPQgTAPgZAAIgGgBg");
	this.shape_1.setTransform(76.6606,145.1602);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.PlayerBody_mc, new cjs.Rectangle(0,0,153.4,290.4), null);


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
	this.shape.graphics.f().s("#000000").ss(9,1,1).p("EgFthjGIFvpkIFvJkEgFthjGQF+F4Fgl4EALfhZiIlupkEgLehZiIFxpkEgLehZiQL7MyLCsyMAAACjzIAAFcIAAFnIAAFnIAARwI29AAIAAx6IAAliIAAliIW9AAEgLeBJ9IW9AUEgLeBaxIW9AKEgLeBVPIW9AFEgLeBPtIAAlwMAAAijf");
	this.shape.setTransform(73.475,695.475);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF99CC").s().p("AreI9IAAx5IW9AKIAARvg");
	this.shape_1.setTransform(73.475,1333.675);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#CCCCCC").s().p("AreIVIAAliIAAlhIAAlwIW9AUIAAFcI29AAIW9AAIAAFmI29gFIW9AFIAAFngALfiug");
	this.shape_2.setTransform(73.475,1223.075);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFCC00").s().p("EgLeBRmMAAAijfQL7MyLCsyMAAACjzg");
	this.shape_3.setTransform(73.475,646.575);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#CC9966").s().p("AreBmIFxpjQF+F4Fgl4IFuJjQlhGYlwAAQluAAl+mYg");
	this.shape_4.setTransform(73.475,112.2375);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#666666").s().p("AlvDUIFwpjIFuJjQiwC8i3AAQi3AAjAi8g");
	this.shape_5.setTransform(73.6,40);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Obstacle_mc, new cjs.Rectangle(-4.5,-4.5,156,1400), null);


(lib.PlayerFlappingAnim_mc = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// PlayerLimb_mc
	this.instance = new lib.PlayerLimb_mc();
	this.instance.setTransform(93.75,272.95,0.6882,1,0,-59.9996,120.0009);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:75.8,skewX:-64.9995,skewY:115.0005,x:71.7,y:320.25},0).wait(1).to({skewX:-69.9995,skewY:110.0005,x:75.9,y:321.95},0).wait(1).to({skewX:-74.9995,skewY:105.0005,x:80.25,y:323.35},0).wait(1).to({skewX:-67.4995,skewY:112.5005,x:73.8,y:321.15},0).wait(1).to({skewX:-59.9995,skewY:120.0005,x:67.65,y:318.15},0).wait(1));

	// PlayerLimb_mc
	this.instance_1 = new lib.PlayerLimb_mc();
	this.instance_1.setTransform(108.7,142.65,0.6965,1,0,29.9993,-150.0007);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({regX:75.8,skewX:-15.0004,skewY:-195.0004,x:58.3,y:156.9},0).wait(1).to({skewX:-60.0008,skewY:-240.0008,x:83.55,y:189.6},0).wait(1).to({skewX:-27.7444,skewY:-207.7444,x:62.75,y:168.05},0).wait(1).to({skewX:4.512,skewY:-175.488,x:56.45,y:138.9},0).wait(1).to({skewX:36.7684,skewY:-143.2316,x:66.4,y:111.05},0).wait(1));

	// PlayerLimb_mc
	this.instance_2 = new lib.PlayerLimb_mc();
	this.instance_2.setTransform(213.05,271.7,0.6882,1,59.9996);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({regX:75.8,rotation:64.9995,x:235.1,y:319},0).wait(1).to({rotation:69.9995,x:230.9,y:320.7},0).wait(1).to({rotation:74.9995,x:226.55,y:322.1},0).wait(1).to({rotation:67.4995,x:233,y:319.9},0).wait(1).to({rotation:59.9995,x:239.15,y:316.9},0).wait(1));

	// PlayerLimb_mc
	this.instance_3 = new lib.PlayerLimb_mc();
	this.instance_3.setTransform(193.1,137.65,0.6965,1,-30);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1).to({regX:75.8,rotation:11.9896,x:242.25,y:147.35},0).wait(1).to({rotation:53.9798,x:219.15,y:177.85},0).wait(1).to({rotation:23.5837,x:238.15,y:157.05},0).wait(1).to({rotation:-6.8124,x:243.8,y:130.55},0).wait(1).to({rotation:-37.2085,x:235.15,y:105.7},0).wait(1));

	// PlayerBody_mc
	this.instance_4 = new lib.PlayerBody_mc();
	this.instance_4.setTransform(147.9,150.2,1,1,0,0,0,76.7,145.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1).to({scaleX:0.9671,scaleY:1.0172,x:147.85,y:150.15},0).wait(1).to({scaleX:0.9341,scaleY:1.0345,x:147.9,y:150.2},0).wait(1).to({scaleX:0.9561,scaleY:1.023},0).wait(1).to({scaleX:0.978,scaleY:1.0115,x:147.85,y:150.15},0).wait(1).to({scaleX:1,scaleY:1,x:147.9,y:150.2},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,300.3,377.6);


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

	// PlayerLimb_mc
	this.instance = new lib.PlayerLimb_mc();
	this.instance.setTransform(108.25,267.95,0.6882,1,0,-59.9996,120.0009);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:75.8,skewX:-58.7229,skewY:121.2771,x:81.15,y:312.55},0).wait(1).to({skewX:-57.4463,skewY:122.5537,x:80.2,y:311.9},0).wait(1).to({skewX:-56.1697,skewY:123.8303,x:79.2,y:311.3},0).wait(1).to({skewX:-54.8932,skewY:125.1068,x:78.25,y:310.65},0).wait(1).to({skewX:-53.6166,skewY:126.3834,x:77.3,y:309.95},0).wait(1).to({skewX:-52.34,skewY:127.66,x:76.4,y:309.25},0).wait(1).to({skewX:-51.0634,skewY:128.9366,x:75.45,y:308.55},0).wait(1).to({skewX:-49.7868,skewY:130.2132,x:74.55,y:307.8},0).wait(1).to({skewX:-48.5102,skewY:131.4898,x:73.7,y:307.05},0).wait(1).to({skewX:-47.2336,skewY:132.7664,x:72.85,y:306.25},0).wait(1).to({skewX:-45.9571,skewY:134.0429,x:72,y:305.45},0).wait(1).to({skewX:-44.6805,skewY:135.3195,x:71.15,y:304.65},0).wait(1).to({skewX:-43.4039,skewY:136.5961,x:70.35,y:303.8},0).wait(1).to({skewX:-42.1273,skewY:137.8727,x:69.55,y:302.95},0).wait(1).to({skewX:-40.8507,skewY:139.1493,x:68.8,y:302.05},0).wait(1).to({skewX:-39.5741,skewY:140.4259,x:68.05,y:301.2},0).wait(1).to({skewX:-38.2976,skewY:141.7024,x:67.3,y:300.3},0).wait(1).to({skewX:-37.021,skewY:142.979,x:66.6,y:299.35},0).wait(1).to({skewX:-35.7444,skewY:144.2556,x:65.9,y:298.4},0).wait(1).to({skewX:-34.4678,skewY:145.5322,x:65.25,y:297.45},0).wait(1).to({skewX:-33.1912,skewY:146.8088,x:64.6,y:296.5},0).wait(1).to({skewX:-31.9146,skewY:148.0854,x:63.95,y:295.55},0).wait(1).to({skewX:-30.638,skewY:149.362,x:63.35,y:294.55},0).wait(1).to({skewX:-29.3615,skewY:150.6385,x:62.8,y:293.55},0).wait(1).to({skewX:-28.0849,skewY:151.9151,x:62.25,y:292.5},0).wait(1).to({skewX:-26.8083,skewY:153.1917,x:61.7,y:291.5},0).wait(1).to({skewX:-25.5317,skewY:154.4683,x:61.2,y:290.45},0).wait(1).to({skewX:-24.2551,skewY:155.7449,x:60.7,y:289.4},0).wait(1).to({skewX:-22.9785,skewY:157.0215,x:60.2,y:288.3},0).wait(1).to({skewX:-21.7019,skewY:158.2981,x:59.8,y:287.25},0).wait(1).to({skewX:-20.4254,skewY:159.5746,x:59.35,y:286.15},0).wait(1).to({skewX:-19.1488,skewY:160.8512,x:58.95,y:285.05},0).wait(1).to({skewX:-17.8722,skewY:162.1278,x:58.6,y:283.95},0).wait(1).to({skewX:-16.5956,skewY:163.4044,x:58.25,y:282.85},0).wait(1).to({skewX:-15.319,skewY:164.681,x:57.95,y:281.75},0).wait(1).to({skewX:-14.0424,skewY:165.9576,x:57.65,y:280.6},0).wait(1).to({skewX:-12.7659,skewY:167.2341,x:57.35,y:279.5},0).wait(1).to({skewX:-11.4893,skewY:168.5107,x:57.15,y:278.35},0).wait(1).to({skewX:-10.2127,skewY:169.7873,x:56.9,y:277.2},0).wait(1).to({skewX:-8.9361,skewY:171.0639,x:56.7,y:276.05},0).wait(1).to({skewX:-7.6595,skewY:172.3405,x:56.55,y:274.9},0).wait(1).to({skewX:-6.3829,skewY:173.6171,x:56.4,y:273.75},0).wait(1).to({skewX:-5.1063,skewY:174.8937,x:56.3,y:272.6},0).wait(1).to({skewX:-3.8298,skewY:176.1702,x:56.2,y:271.45},0).wait(1).to({skewX:-2.5532,skewY:177.4468,x:56.15,y:270.25},0).wait(1).to({skewX:-1.2766,skewY:178.7234,x:56.1,y:269.1},0).wait(1).to({skewX:0,skewY:180,y:267.95},0).wait(1));

	// PlayerLimb_mc
	this.instance_1 = new lib.PlayerLimb_mc();
	this.instance_1.setTransform(123.15,137.65,0.6965,0.9999,0,-45,135);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({regX:75.8,scaleY:1,skewX:-43.4043,skewY:136.5957,x:84.8,y:173.95},0).wait(1).to({skewX:-41.8085,skewY:138.1915,x:83.8,y:172.85},0).wait(1).to({skewX:-40.2128,skewY:139.7872,x:82.85,y:171.75},0).wait(1).to({scaleY:0.9999,skewX:-38.6171,skewY:141.3829,x:81.9,y:170.6},0).wait(1).to({scaleY:1,skewX:-37.0214,skewY:142.9786,x:81,y:169.45},0).wait(1).to({skewX:-35.4256,skewY:144.5744,x:80.15,y:168.25},0).wait(1).to({skewX:-33.8299,skewY:146.1701,x:79.3,y:167.05},0).wait(1).to({skewX:-32.2342,skewY:147.7658,x:78.5,y:165.8},0).wait(1).to({skewX:-30.6385,skewY:149.3615,x:77.75,y:164.55},0).wait(1).to({skewX:-29.0427,skewY:150.9573,x:77,y:163.3},0).wait(1).to({skewX:-27.447,skewY:152.553,x:76.3,y:162},0).wait(1).to({scaleY:0.9999,skewX:-25.8513,skewY:154.1487,x:75.65,y:160.65},0).wait(1).to({scaleY:1,skewX:-24.2555,skewY:155.7445,x:75,y:159.35},0).wait(1).to({skewX:-22.6598,skewY:157.3402,x:74.45,y:158},0).wait(1).to({skewX:-21.0641,skewY:158.9359,x:73.9,y:156.6},0).wait(1).to({skewX:-19.4684,skewY:160.5316,x:73.35,y:155.25},0).wait(1).to({skewX:-17.8726,skewY:162.1274,x:72.9,y:153.85},0).wait(1).to({skewX:-16.2769,skewY:163.7231,x:72.45,y:152.45},0).wait(1).to({skewX:-14.6812,skewY:165.3188,x:72.1,y:151.05},0).wait(1).to({skewX:-13.0854,skewY:166.9146,x:71.75,y:149.6},0).wait(1).to({skewX:-11.4897,skewY:168.5103,x:71.4,y:148.15},0).wait(1).to({skewX:-9.894,skewY:170.106,x:71.15,y:146.7},0).wait(1).to({skewX:-8.2983,skewY:171.7017,x:70.9,y:145.25},0).wait(1).to({skewX:-6.7025,skewY:173.2975,x:70.7,y:143.8},0).wait(1).to({skewX:-5.1068,skewY:174.8932,x:70.55,y:142.35},0).wait(1).to({skewX:-3.5111,skewY:176.4889,x:70.45,y:140.9},0).wait(1).to({skewX:-1.9154,skewY:178.0846,x:70.4,y:139.4},0).wait(1).to({skewX:-0.3196,skewY:179.6804,x:70.35,y:137.95},0).wait(1).to({skewX:1.2761,skewY:181.2761,y:136.45},0).wait(1).to({skewX:2.8718,skewY:182.8718,x:70.4,y:135},0).wait(1).to({scaleY:0.9999,skewX:4.4676,skewY:184.4676,x:70.5,y:133.55},0).wait(1).to({scaleY:1,skewX:6.0633,skewY:186.0633,x:70.65,y:132.05},0).wait(1).to({skewX:7.659,skewY:187.659,x:70.85,y:130.6},0).wait(1).to({skewX:9.2547,skewY:189.2547,x:71.05,y:129.15},0).wait(1).to({skewX:10.8505,skewY:190.8505,x:71.3,y:127.7},0).wait(1).to({skewX:12.4462,skewY:192.4462,x:71.6,y:126.25},0).wait(1).to({scaleY:0.9999,skewX:14.0419,skewY:194.0419,x:71.95,y:124.85},0).wait(1).to({scaleY:1,skewX:15.6377,skewY:195.6377,x:72.3,y:123.4},0).wait(1).to({skewX:17.2334,skewY:197.2334,x:72.75,y:122},0).wait(1).to({skewX:18.8291,skewY:198.8291,x:73.2,y:120.6},0).wait(1).to({skewX:20.4248,skewY:200.4248,x:73.65,y:119.25},0).wait(1).to({skewX:22.0206,skewY:202.0206,x:74.2,y:117.85},0).wait(1).to({scaleY:0.9999,skewX:23.6163,skewY:203.6163,x:74.8,y:116.5},0).wait(1).to({skewX:25.212,skewY:205.212,x:75.4,y:115.15},0).wait(1).to({scaleY:1,skewX:26.8077,skewY:206.8077,x:76.05,y:113.85},0).wait(1).to({skewX:28.4035,skewY:208.4035,x:76.7,y:112.55},0).wait(1).to({skewX:29.9992,skewY:209.9992,x:77.45,y:111.25},0).wait(1));

	// PlayerLimb_mc
	this.instance_2 = new lib.PlayerLimb_mc();
	this.instance_2.setTransform(227.55,266.7,0.6882,1,59.9996);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({regX:75.8,rotation:58.7229,x:254.65,y:311.3},0).wait(1).to({rotation:57.4463,x:255.6,y:310.65},0).wait(1).to({rotation:56.1697,x:256.6,y:310.05},0).wait(1).to({rotation:54.8932,x:257.55,y:309.4},0).wait(1).to({rotation:53.6166,x:258.5,y:308.7},0).wait(1).to({rotation:52.34,x:259.4,y:308},0).wait(1).to({rotation:51.0634,x:260.35,y:307.3},0).wait(1).to({rotation:49.7868,x:261.25,y:306.55},0).wait(1).to({rotation:48.5102,x:262.1,y:305.8},0).wait(1).to({rotation:47.2336,x:262.95,y:305},0).wait(1).to({rotation:45.9571,x:263.8,y:304.2},0).wait(1).to({rotation:44.6805,x:264.65,y:303.4},0).wait(1).to({rotation:43.4039,x:265.45,y:302.55},0).wait(1).to({rotation:42.1273,x:266.25,y:301.7},0).wait(1).to({rotation:40.8507,x:267,y:300.8},0).wait(1).to({rotation:39.5741,x:267.75,y:299.95},0).wait(1).to({rotation:38.2976,x:268.5,y:299.05},0).wait(1).to({rotation:37.021,x:269.2,y:298.1},0).wait(1).to({rotation:35.7444,x:269.9,y:297.15},0).wait(1).to({rotation:34.4678,x:270.55,y:296.2},0).wait(1).to({rotation:33.1912,x:271.2,y:295.25},0).wait(1).to({rotation:31.9146,x:271.85,y:294.3},0).wait(1).to({rotation:30.638,x:272.45,y:293.3},0).wait(1).to({rotation:29.3615,x:273,y:292.3},0).wait(1).to({rotation:28.0849,x:273.55,y:291.25},0).wait(1).to({rotation:26.8083,x:274.1,y:290.25},0).wait(1).to({rotation:25.5317,x:274.6,y:289.2},0).wait(1).to({rotation:24.2551,x:275.1,y:288.15},0).wait(1).to({rotation:22.9785,x:275.6,y:287.05},0).wait(1).to({rotation:21.7019,x:276,y:286},0).wait(1).to({rotation:20.4254,x:276.45,y:284.9},0).wait(1).to({rotation:19.1488,x:276.85,y:283.8},0).wait(1).to({rotation:17.8722,x:277.2,y:282.7},0).wait(1).to({rotation:16.5956,x:277.55,y:281.6},0).wait(1).to({rotation:15.319,x:277.85,y:280.5},0).wait(1).to({rotation:14.0424,x:278.15,y:279.35},0).wait(1).to({rotation:12.7659,x:278.45,y:278.25},0).wait(1).to({rotation:11.4893,x:278.65,y:277.1},0).wait(1).to({rotation:10.2127,x:278.9,y:275.95},0).wait(1).to({rotation:8.9361,x:279.1,y:274.8},0).wait(1).to({rotation:7.6595,x:279.25,y:273.65},0).wait(1).to({rotation:6.3829,x:279.4,y:272.5},0).wait(1).to({rotation:5.1063,x:279.5,y:271.35},0).wait(1).to({rotation:3.8298,x:279.6,y:270.2},0).wait(1).to({rotation:2.5532,x:279.65,y:269},0).wait(1).to({rotation:1.2766,x:279.7,y:267.85},0).wait(1).to({rotation:0,y:266.7},0).wait(1));

	// PlayerLimb_mc
	this.instance_3 = new lib.PlayerLimb_mc();
	this.instance_3.setTransform(207.6,132.7,0.6965,0.9999,40.9801);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1).to({regX:75.8,scaleY:1,rotation:39.3845,x:248.4,y:166.2},0).wait(1).to({rotation:37.7888,x:249.3,y:165.05},0).wait(1).to({rotation:36.1931,x:250.2,y:163.9},0).wait(1).to({rotation:34.5974,x:251.05,y:162.7},0).wait(1).to({rotation:33.0017,x:251.9,y:161.45},0).wait(1).to({rotation:31.406,x:252.65,y:160.2},0).wait(1).to({rotation:29.8103,x:253.4,y:158.95},0).wait(1).to({rotation:28.2146,x:254.1,y:157.65},0).wait(1).to({rotation:26.6189,x:254.8,y:156.35},0).wait(1).to({rotation:25.0232,x:255.45,y:155.05},0).wait(1).to({rotation:23.4275,x:256.05,y:153.7},0).wait(1).to({rotation:21.8318,x:256.6,y:152.35},0).wait(1).to({rotation:20.2361,x:257.15,y:150.95},0).wait(1).to({rotation:18.6404,x:257.6,y:149.55},0).wait(1).to({rotation:17.0447,x:258.1,y:148.15},0).wait(1).to({rotation:15.449,x:258.5,y:146.75},0).wait(1).to({rotation:13.8533,x:258.85,y:145.35},0).wait(1).to({rotation:12.2576,x:259.2,y:143.9},0).wait(1).to({rotation:10.6619,x:259.5,y:142.45},0).wait(1).to({rotation:9.0662,x:259.75,y:141},0).wait(1).to({rotation:7.4705,x:259.95,y:139.55},0).wait(1).to({rotation:5.8748,x:260.1,y:138.1},0).wait(1).to({rotation:4.2791,x:260.25,y:136.65},0).wait(1).to({rotation:2.6834,x:260.35,y:135.15},0).wait(1).to({rotation:1.0877,x:260.4,y:133.7},0).wait(1).to({rotation:-0.508,y:132.25},0).wait(1).to({rotation:-2.1037,x:260.35,y:130.75},0).wait(1).to({rotation:-3.6994,x:260.3,y:129.3},0).wait(1).to({rotation:-5.2951,x:260.15,y:127.85},0).wait(1).to({rotation:-6.8908,x:260,y:126.35},0).wait(1).to({rotation:-8.4865,x:259.8,y:124.9},0).wait(1).to({rotation:-10.0822,x:259.6,y:123.45},0).wait(1).to({rotation:-11.6779,x:259.3,y:122},0).wait(1).to({rotation:-13.2736,x:259,y:120.6},0).wait(1).to({rotation:-14.8693,x:258.65,y:119.15},0).wait(1).to({rotation:-16.465,x:258.25,y:117.75},0).wait(1).to({rotation:-18.0607,x:257.8,y:116.35},0).wait(1).to({rotation:-19.6564,x:257.3,y:114.95},0).wait(1).to({rotation:-21.2521,x:256.8,y:113.55},0).wait(1).to({rotation:-22.8478,x:256.25,y:112.2},0).wait(1).to({rotation:-24.4435,x:255.65,y:110.85},0).wait(1).to({rotation:-26.0392,x:255.05,y:109.5},0).wait(1).to({rotation:-27.6349,x:254.35,y:108.2},0).wait(1).to({rotation:-29.2306,x:253.65,y:106.9},0).wait(1).to({rotation:-30.8263,x:252.95,y:105.65},0).wait(1).to({rotation:-32.422,x:252.15,y:104.4},0).wait(1).to({rotation:-34.0177,x:251.35,y:103.15},0).wait(1));

	// PlayerBody_mc
	this.instance_4 = new lib.PlayerBody_mc();
	this.instance_4.setTransform(162.4,145.2,1,1,0,0,0,76.7,145.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1).to({scaleX:1.001,scaleY:0.9987,y:145.25},0).wait(1).to({scaleX:1.0021,scaleY:0.9974,x:162.35,y:145.35},0).wait(1).to({scaleX:1.0031,scaleY:0.9961,x:162.4,y:145.4},0).wait(1).to({scaleX:1.0042,scaleY:0.9949,x:162.35,y:145.5},0).wait(1).to({scaleX:1.0052,scaleY:0.9936,x:162.4,y:145.55},0).wait(1).to({scaleX:1.0062,scaleY:0.9923,y:145.65},0).wait(1).to({scaleX:1.0073,scaleY:0.991,x:162.35,y:145.75},0).wait(1).to({scaleX:1.0083,scaleY:0.9897,x:162.4,y:145.8},0).wait(1).to({scaleX:1.0094,scaleY:0.9884,x:162.35,y:145.85},0).wait(1).to({scaleX:1.0104,scaleY:0.9871,x:162.4,y:146},0).wait(1).to({scaleX:1.0114,scaleY:0.9858,y:146.05},0).wait(1).to({scaleX:1.0125,scaleY:0.9846,x:162.35,y:146.1},0).wait(1).to({scaleX:1.0135,scaleY:0.9833,x:162.4,y:146.2},0).wait(1).to({scaleX:1.0146,scaleY:0.982,x:162.35,y:146.3},0).wait(1).to({scaleX:1.0156,scaleY:0.9807,x:162.4,y:146.35},0).wait(1).to({scaleX:1.0167,scaleY:0.9794,y:146.45},0).wait(1).to({scaleX:1.0177,scaleY:0.9781,x:162.35,y:146.5},0).wait(1).to({scaleX:1.0187,scaleY:0.9768,x:162.4,y:146.6},0).wait(1).to({scaleX:1.0198,scaleY:0.9755,x:162.35,y:146.7},0).wait(1).to({scaleX:1.0208,scaleY:0.9743,x:162.4,y:146.75},0).wait(1).to({scaleX:1.0219,scaleY:0.973,y:146.8},0).wait(1).to({scaleX:1.0229,scaleY:0.9717,x:162.35,y:146.95},0).wait(1).to({scaleX:1.0239,scaleY:0.9704,x:162.4,y:147},0).wait(1).to({scaleX:1.025,scaleY:0.9691,x:162.35,y:147.05},0).wait(1).to({scaleX:1.026,scaleY:0.9678,x:162.4,y:147.2},0).wait(1).to({scaleX:1.0271,scaleY:0.9665,y:147.25},0).wait(1).to({scaleX:1.0281,scaleY:0.9653,x:162.35,y:147.3},0).wait(1).to({scaleX:1.0291,scaleY:0.964,x:162.4,y:147.4},0).wait(1).to({scaleX:1.0302,scaleY:0.9627,x:162.35,y:147.5},0).wait(1).to({scaleX:1.0312,scaleY:0.9614,x:162.4,y:147.55},0).wait(1).to({scaleX:1.0323,scaleY:0.9601,x:162.35,y:147.65},0).wait(1).to({scaleX:1.0333,scaleY:0.9588,y:147.7},0).wait(1).to({scaleX:1.0343,scaleY:0.9575,x:162.4,y:147.8},0).wait(1).to({scaleX:1.0354,scaleY:0.9562,x:162.35,y:147.9},0).wait(1).to({scaleX:1.0364,scaleY:0.955,x:162.4,y:147.95},0).wait(1).to({scaleX:1.0375,scaleY:0.9537,x:162.35,y:148},0).wait(1).to({scaleX:1.0385,scaleY:0.9524,y:148.15},0).wait(1).to({scaleX:1.0396,scaleY:0.9511,x:162.4,y:148.2},0).wait(1).to({scaleX:1.0406,scaleY:0.9498,x:162.35,y:148.25},0).wait(1).to({scaleX:1.0416,scaleY:0.9485,x:162.4,y:148.35},0).wait(1).to({scaleX:1.0427,scaleY:0.9472,x:162.35,y:148.45},0).wait(1).to({scaleX:1.0437,scaleY:0.9459,y:148.5},0).wait(1).to({scaleX:1.0448,scaleY:0.9447,x:162.4,y:148.6},0).wait(1).to({scaleX:1.0458,scaleY:0.9434,x:162.35,y:148.7},0).wait(1).to({scaleX:1.0468,scaleY:0.9421,x:162.4,y:148.75},0).wait(1).to({scaleX:1.0479,scaleY:0.9408,x:162.35,y:148.85},0).wait(1).to({scaleX:1.0489,scaleY:0.9395,x:162.4,y:148.9},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,335.8,363.3);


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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(7));

	// Graphics
	this.instance = new lib.PlayerFallingAnim_mc();
	this.instance.setTransform(-2.35,-0.8,1,1,0,0,0,167.8,181.6);

	this.instance_1 = new lib.PlayerFlappingAnim_mc();
	this.instance_1.setTransform(-4.85,-0.3,1,1,0,0,0,150.9,186.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(6));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-143.5,-182.4,277.3,363.8);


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
	this.instance = new lib.Obstacle_mc();
	this.instance.setTransform(73.5,714.7,1,1,0,180,0,73.5,695.5);

	this.instance_1 = new lib.Obstacle_mc();
	this.instance_1.setTransform(73.5,2527.2,1,1,0,0,0,73.5,695.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Obstacles_mc, new cjs.Rectangle(-4.5,14.8,156,3212.3999999999996), null);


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
	this.ScoreGate = new lib.ScoreGate_mc();
	this.ScoreGate.name = "ScoreGate";
	this.ScoreGate.setTransform(72.65,1249.8,1,1,0,0,0,0,177.6);

	this.timeline.addTween(cjs.Tween.get(this.ScoreGate).wait(1).to({regY:179.8,x:46.3,y:1251.9},0).wait(1).to({x:20,y:1251.8},0).wait(1).to({x:-6.25,y:1251.75},0).wait(1).to({x:-32.55,y:1251.65},0).wait(1).to({x:-58.85,y:1251.55},0).wait(1).to({x:-85.15,y:1251.5},0).wait(1).to({x:-111.45,y:1251.4},0).wait(1).to({x:-137.75,y:1251.3},0).wait(1).to({x:-164.05,y:1251.25},0).wait(1).to({x:-190.35,y:1251.15},0).wait(1).to({x:-216.65,y:1251.05},0).wait(1).to({x:-243,y:1251},0).wait(1).to({x:-269.3,y:1250.9},0).wait(1).to({x:-295.6,y:1250.85},0).wait(1).to({x:-321.9,y:1250.75},0).wait(1).to({x:-348.2,y:1250.65},0).wait(1).to({x:-374.5,y:1250.6},0).wait(1).to({x:-400.8,y:1250.5},0).wait(1).to({x:-427.1,y:1250.4},0).wait(1).to({x:-453.4,y:1250.35},0).wait(1).to({x:-479.7,y:1250.25},0).wait(1).to({x:-506,y:1250.15},0).wait(1).to({x:-532.3,y:1250.1},0).wait(1).to({x:-558.65,y:1250},0).wait(1).to({x:-584.95,y:1249.95},0).wait(1).to({x:-611.25,y:1249.85},0).wait(1).to({x:-637.55,y:1249.75},0).wait(1).to({x:-663.85,y:1249.7},0).wait(1).to({x:-690.15,y:1249.6},0).wait(1).to({x:-716.45,y:1249.5},0).wait(1).to({x:-742.75,y:1249.45},0).wait(1).to({x:-769.05,y:1249.35},0).wait(1).to({x:-795.35,y:1249.25},0).wait(1).to({x:-821.65,y:1249.2},0).wait(1).to({x:-847.95,y:1249.1},0).wait(1).to({x:-874.3,y:1249.05},0).wait(1).to({x:-900.6,y:1248.95},0).wait(1).to({x:-926.9,y:1248.85},0).wait(1).to({x:-953.2,y:1248.8},0).wait(1).to({x:-979.5,y:1248.7},0).wait(1).to({x:-1005.8,y:1248.6},0).wait(1).to({x:-1032.1,y:1248.55},0).wait(1).to({x:-1058.4,y:1248.45},0).wait(1).to({x:-1084.7,y:1248.35},0).wait(1).to({x:-1111,y:1248.3},0).wait(1).to({x:-1137.3,y:1248.2},0).wait(1).to({x:-1163.65,y:1248.15},0).wait(1));

	// MovingObstacles
	this.Obstacles = new lib.Obstacles_mc();
	this.Obstacles.name = "Obstacles";
	this.Obstacles.setTransform(73.5,1233.85,1,1,0,0,0,73.5,1601.7);

	this.timeline.addTween(cjs.Tween.get(this.Obstacles).wait(1).to({regY:1621,x:47.2,y:1253.1},0).wait(1).to({x:20.9,y:1253},0).wait(1).to({x:-5.4,y:1252.95},0).wait(1).to({x:-31.7,y:1252.85},0).wait(1).to({x:-58,y:1252.75},0).wait(1).to({x:-84.3,y:1252.7},0).wait(1).to({x:-110.6,y:1252.6},0).wait(1).to({x:-136.9,y:1252.5},0).wait(1).to({x:-163.2,y:1252.45},0).wait(1).to({x:-189.5,y:1252.35},0).wait(1).to({x:-215.8,y:1252.25},0).wait(1).to({x:-242.15,y:1252.2},0).wait(1).to({x:-268.45,y:1252.1},0).wait(1).to({x:-294.75,y:1252.05},0).wait(1).to({x:-321.05,y:1251.95},0).wait(1).to({x:-347.35,y:1251.85},0).wait(1).to({x:-373.65,y:1251.8},0).wait(1).to({x:-399.95,y:1251.7},0).wait(1).to({x:-426.25,y:1251.6},0).wait(1).to({x:-452.55,y:1251.55},0).wait(1).to({x:-478.85,y:1251.45},0).wait(1).to({x:-505.15,y:1251.35},0).wait(1).to({x:-531.45,y:1251.3},0).wait(1).to({x:-557.8,y:1251.2},0).wait(1).to({x:-584.1,y:1251.15},0).wait(1).to({x:-610.4,y:1251.05},0).wait(1).to({x:-636.7,y:1250.95},0).wait(1).to({x:-663,y:1250.9},0).wait(1).to({x:-689.3,y:1250.8},0).wait(1).to({x:-715.6,y:1250.7},0).wait(1).to({x:-741.9,y:1250.65},0).wait(1).to({x:-768.2,y:1250.55},0).wait(1).to({x:-794.5,y:1250.45},0).wait(1).to({x:-820.8,y:1250.4},0).wait(1).to({x:-847.1,y:1250.3},0).wait(1).to({x:-873.45,y:1250.25},0).wait(1).to({x:-899.75,y:1250.15},0).wait(1).to({x:-926.05,y:1250.05},0).wait(1).to({x:-952.35,y:1250},0).wait(1).to({x:-978.65,y:1249.9},0).wait(1).to({x:-1004.95,y:1249.8},0).wait(1).to({x:-1031.25,y:1249.75},0).wait(1).to({x:-1057.55,y:1249.65},0).wait(1).to({x:-1083.85,y:1249.55},0).wait(1).to({x:-1110.15,y:1249.5},0).wait(1).to({x:-1136.45,y:1249.4},0).wait(1).to({x:-1162.8,y:1249.3},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1240.8,-356.9,1392.3,3216.2000000000003);


// stage content:
(lib.barnettaaron_LATE_728_1341603_barnett_lab10 = function(mode,startPosition,loop,reversed) {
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
			if(exportRoot.Player.y > 1400)
			{
					exportRoot.gotoAndStop(2);
			}
		}
		
		function collision()
		{
			var pt = exportRoot.Player.localToLocal(0,0, exportRoot.MovingObstacles.Obstacles);
			if(exportRoot.MovingObstacles.Obstacles.hitTest(pt.x,pt.y))
			{
					exportRoot.gotoAndStop(2);
			}
		}
		
		function scoreUpdate()
		{
			var pt = exportRoot.Player.localToLocal(0,0, exportRoot.MovingObstacles.ScoreGate);
			if(exportRoot.MovingObstacles.ScoreGate.hitTest(pt.x,pt.y))
			{
				score++;
				exportRoot.ScoreText.text = score;
			}
		}
		
		this.addEventListener("click", upAndAway.bind(this));
		
		function upAndAway()
		{
			playerVelocity = -20;
			exportRoot.Player.gotoAndPlay(1);
		}
	}
	this.frame_2 = function() {
		this.addEventListener("click", resetGame.bind(this));
		
		function resetGame()
		{
			window.location.reload(true);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1).call(this.frame_1).wait(1).call(this.frame_2).wait(1));

	// Screen
	this.StartGame = new lib.StartGame_btn();
	this.StartGame.name = "StartGame";
	this.StartGame.setTransform(381.35,440.7,1,1,0,0,0,225.8,85.2);
	new cjs.ButtonHelper(this.StartGame, 0, 1, 1);

	this.instance = new lib.PlayerFlappingAnim_mc();
	this.instance.setTransform(362.9,854.1,1,1,0,0,0,150.9,186.6);

	this.text = new cjs.Text("Game Over", "94px 'Arial'");
	this.text.textAlign = "center";
	this.text.lineHeight = 107;
	this.text.lineWidth = 479;
	this.text.parent = this;
	this.text.setTransform(366.8,458.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.StartGame}]}).to({state:[]},1).to({state:[{t:this.text},{t:this.instance}]},1).wait(1));

	// ScoreText
	this.ScoreText = new cjs.Text("0", "41px 'Arial'");
	this.ScoreText.name = "ScoreText";
	this.ScoreText.lineHeight = 48;
	this.ScoreText.lineWidth = 117;
	this.ScoreText.parent = this;
	this.ScoreText.setTransform(610.2,47.4);

	this.text_1 = new cjs.Text("Score:", "41px 'Arial'");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 48;
	this.text_1.lineWidth = 117;
	this.text_1.parent = this;
	this.text_1.setTransform(530.75,47.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.text_1},{t:this.ScoreText}]},1).wait(2));

	// Player_mc
	this.Player = new lib.Player_mc();
	this.Player.name = "Player";
	this.Player.setTransform(209.9,289.45,0.7467,0.7467,0,0,0,137.6,181.2);
	this.Player._off = true;

	this.timeline.addTween(cjs.Tween.get(this.Player).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// MovingObstacles
	this.MovingObstacles = new lib.MovingObstacles_mc();
	this.MovingObstacles.name = "MovingObstacles";
	this.MovingObstacles.setTransform(1019.5,1502.1,1,1,0,0,0,73.5,695.5);
	this.MovingObstacles._off = true;

	this.timeline.addTween(cjs.Tween.get(this.MovingObstacles).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// Background
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(11,1,1).p("Eg8chlhIIkAAMBwVAAAIAASsIAARsIAAOzIAAShIAARRIAASFIAATwIAAX2IAAU+IAAVZIAAMEMhwVAAAIokAAIAAsEIAA1ZIAA0+IAA32IAAzwIAAyFIAAxRIAAyhIAAtkIAAyGg");
	this.shape.setTransform(379.525,627.6);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#33FFFF").ss(1,1,1,3,true).p("Eg/sAT9IIkAAMBwVAAAEg/sAANIIkAAMBwVAAAEg/sgR4IIkAAMBwVAAAEg/sgjJIIkAAMBwVAAAEg/sg1qIIkAAMBwVAAAEg/shDOIIkgGMBwVgBJEg/shVUIIkgEMBwVgAxEg/sArzIIkAAMBwVAAAIEcAAEg/sBAxIIkAAMBwVAAAIGgAAEg/sBWKIIkAAMBwVAAA");
	this.shape_1.setTransform(400.325,648.825);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#FF3333").ss(1,1,1,3,true).p("EAAAhoVIAATdIAASEIAANqIAAShIAARRIAASFIAATwIAAX2IAAU+IAAVZIAAMEIAAFo");
	this.shape_2.setTransform(47.4,645.6);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("Egz4BliIAAsEMBwVAAAIAAMEgEgz4BliIokAAIAAsEIAA1ZIAA09IAA33IAAzvIAAyGIAAxRIAAygIAAtlIAAyGIAAzhIIkAAMBwVAAAIAAStMhwVAAwIAAzdIAATdIokAEIIkgEIAASFIokAFIIkgFIAANqIokAAIIkAAIAASgIokAAIIkAAIAARRIokAAIIkAAIAASGIokAAIIkAAIAATvIokAAIIkAAIAAX3IokAAIIkAAIAAU9IokAAIIkAAIAAVZIokAAIIkAAIAAMEgEgz4BZeIAA1ZMBwVAAAIAAVZgEgz4BZegEgz4BEFIAA09MBwVAAAIAAU9gEgz4BEFgEgz4AvIIAA33MBwVAAAIAAX3gEgz4AvIgEgz4AXRIAAzvMBwVAAAIAATvgEgz4AXRgEgz4ADiIAAyGMBwVAAAIAASGgEgz4ADigEgz4gOkIAAxRMBwVAAAIAARRgEgz4gOkgEgz4gf1IAAygMBwVAAAIAASggEgz4gf1gEgz4gyVIAAtqMBwVgBKIAAO0gEgz4gyVgEgz4g//IAAyFMBwVgAwIAARrMhwVABKgEA8dhBJgEA8dhS0g");
	this.shape_3.setTransform(379.525,627.6);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#FF3333").ss(1,1,1,3,true).p("EAAAhoVIAATdIAASEIAANrIAASgIAARRIAASGIAATvIAAX3IAAU+IAAVYIAAMEIAAFo");
	this.shape_4.setTransform(54.8,667.8);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().s("#33FFFF").ss(1,1,1,3,true).p("Eg/shVUIIkgEMBwVgAxEg/shDOIIkgGMBwVgBJEg/sg1qIIkAAMBwVAAAEg/sgjJIIkAAMBwVAAAEg/sgR4IIkAAMBwVAAAEg/sAANIIkAAMBwVAAAEg/sAT9IIkAAMBwVAAAEg/sArzIIkAAMBwVAAAICUAAICIAAEg/sBAxIIkAAMBwVAAAICUAAIEMAAEg/sBWKIIkAAMBwVAAA");
	this.shape_5.setTransform(407.725,671.025);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f().s("#FFFFFF").ss(11,1,1).p("Eg8chlhIIkAAMBwVAAAIAASsIAARsIAAO0IAASgIAARRIAASGIAATvIAAX3IAAU+IAAVYIAALcIAAAoMhwVAAAIokAAIAAgoIAArcIAA1YIAA0+IAA33IAAzvIAAyGIAAxRIAAygIAAtlIAAyGg");
	this.shape_6.setTransform(386.925,649.8);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("Egz4BliIAAsEMBwVAAAIAALbIAAApgEgz4BliIokAAIAAgpIAArbIAA1YIAA0+IAA33IAAzvIAAyFIAAxSIAAyhIAAtkIAAyGIAAzhIIkAAMBwVAAAIAASsMhwVAAyIAAzeIAATeIokADIIkgDIAASDIokAGIIkgGIAANqIokAAIIkAAIAAShIokAAIIkAAIAARSIokAAIIkAAIAASFIokAAIIkAAIAATvIokAAIIkAAIAAX3IokAAIIkAAIAAU+IokAAIIkAAIAAVYIokAAIIkAAIAAMEgEgz4BZeIAA1YMBwVAAAIAAVYgEgz4BZegEgz4BEGIAA0+MBwVAAAIAAU+gEgz4BEGgEgz4AvIIAA33MBwVAAAIAAX3gEgz4AvIgEgz4AXRIAAzvMBwVAAAIAATvgEgz4AXRgEgz4ADiIAAyFMBwVAAAIAASFgEgz4ADigEgz4gOjIAAxSMBwVAAAIAARSgEgz4gOjgEgz4gf1IAAyhMBwVAAAIAAShgEgz4gf1gEgz4gyWIAAtqMBwVgBJIAAOzgEgz4gyWgEgz4hAAIAAyDMBwVgAyIAARsMhwVABJgEA8dhBJgEA8dhS1g");
	this.shape_7.setTransform(386.925,649.8);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#BFE0D8").s().p("EA81BlyIAArbIAA1ZIAA0+IAA32IAAzwIAAyFIAAxRIAAyhIAAuzIAAxsIAAysMhwVAAAIokAAIAAThIAASGIAANkIAAShIAARRIAASFIAATwIAAX2IAAU+IAAVZIAALbIjEAAMAAAjLjMB+RAAAMAAACVxIiUAAICUAAIAAU+IiUAAICUAAMAAAAg0gEA/JAwAg");
	this.shape_8.setTransform(384.525,644.125);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4}]},1).wait(2));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(364.5,612.3,733,3053.6000000000004);
// library properties:
lib.properties = {
	id: 'B7DF7B2DCFFFD948931A37E56D425E83',
	width: 768,
	height: 1280,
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
an.compositions['B7DF7B2DCFFFD948931A37E56D425E83'] = {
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