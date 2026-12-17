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


(lib.StartGames_btn = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("Start", "85px 'Impact'");
	this.text.lineHeight = 106;
	this.text.lineWidth = 170;
	this.text.parent = this;
	this.text.setTransform(131.75,29.4);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(17,1,1).p("Egg6gLGMBB1AAAIAAWNMhB1AAAg");
	this.shape.setTransform(210.65,71.075);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF0000").s().p("Egg6ALHIAA2NMBB0AAAIAAWNg");
	this.shape_1.setTransform(210.65,71.075);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-8.5,-8.5,438.3,159.2);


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
	this.shape.graphics.f().s("#666666").ss(17,1,1).p("AAA1dMAAAAq7");
	this.shape.setTransform(0,208.05);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ScoreGate_mc, new cjs.Rectangle(-8.5,62.2,17,291.8), null);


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
	this.shape.graphics.f().s("#000000").ss(8,1,1).p("ALklTQhuAzicAEQk2AHjgjtIrGL3QC4grDdCHQBvBDBKBMQAPgOAcgSQA4gkBAgPQDJgyDICoQAPgpA3gnQBvhNDOAQ");
	this.shape.setTransform(77.125,51.525);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AgRGNQhAAPg4AkQgcASgPAOQhKhMhvhDQjdiHi4ArILGr3QDgDtE2gHQCcgEBugzQhACIgYB7QgxD4B7CdQAUAaAZAXQjOgQhvBNQg3AngPApQjIiojJAyg");
	this.shape_1.setTransform(77.125,51.525);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.PlayerLimb_mc, new cjs.Rectangle(-4,-4,162.3,111.1), null);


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
	this.shape.graphics.f().s("#000000").ss(8,1,1).p("AIqoYQANAaAHATQAFAMAOAjQAvB7AYB0QARBWADBKQALEBiNCfQixDHmVAhQlogjijiYQgZgXgUgaQh7icAxj4QAYh7BAiJQAcg9Akg/QAlhBAog7AmYpQQBbDPAEBBQABATgFAFIJ0AnQAHhCAdhMQA7iZB0gy");
	this.shape.setTransform(68.4668,60.275);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AonGgQgZgXgUgaQh7icAxj4QAYh7BAiJQAcg9Akg/QAlhBAog7IAhgvQBbDPAEBBQABATgFAFIJ0AnQAHhCAdhMQA7iZB0gyIAgBCQANAaAHATIATAvQAvB7AYB0QARBWADBKQALEBiNCfQixDHmVAhQlogjijiYg");
	this.shape_1.setTransform(68.4668,60.275);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.PlayerBody_mc, new cjs.Rectangle(-4,-4,145,128.6), null);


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
	this.shape.graphics.f().s("#FF0000").ss(5,1,1).p("EgFWh3FIAAAAQAcAbAfArQA/BaANBYQApEankCbQoLCnjIC0QgfAcgXAdQhXBrAbBvQgFBHBBBaQANASARATQAeAkAlAiIAfAaQBHAmgrBRQgNAagXAbIgUAVIAsgNQAzgSAigYQBvhOhdhxQg2hBAGhhQAGhaA1hJQA2hLBKgMQBVgNBOBPQiJB2gSCKQgGArAHAoIAHAfQBfB6BeCFQC9EIgDA1QgDAxh7B8Qg7A5gVAUQggAiAHACQgoBMBYBZQAXAYAeAXEgFHh3TIMCATQgqAVgqAyQhVBjgCCQQgqDED+DXQBBA3CPBlQB7BWAkAlQAOAOBrBYQAjAdAZAbQAeAgARAcQBLCAh6C3QgYAlggAmQi9DjB9CEQAnAoBAAaQABABABAAIA6ASIhEgCQhRgGhEgTQjXg+AGiwIAVg4QAWhFAKg7QAfi9hwgeIhEghQhSgkhEgRQjYg1AFCpQBFA8A/BHQB9CNgiA3EAGrhcBQgGAHgGAHEgGRg5KQgrApgEA+QgKCYEZCdQAnASAyAgQBiBAA1BEQCqDalmC0QCdg5CBheQEBi8iUi6QhsiJgohAQg9hggFhFQgGhOA/hCQBBhFCZhFQCYhEBvhpQBqhmAnhsQAnhwgrhYQgvheiJguQhqhLgPhfQgIgvAOgfQBMCSDXAgQA+AJBCgCQAGAAAGgBIA8gFIg7gGIgNgCQhSgQg1goQipiAC7k8QAcg0i9iOQhehHhkg9QhthnBCirQAdhMAug8EgLXhNNIgMgWQgGgJgEgJQgLgWgFgVQgXheBigtQAngTA+gbQAugVAYgUQA4gwALiBQAFhDAxgUQAqgQA7ATQA3ASAiAjQAkAkgRAaQgNAUgHAcQgHAggHANQgaA4iIBIQiHBJA7BgQAQAZAnAnQAfAfgCAGQAAADAeAzQAgA4ADAxQAJCjkoB7EgL3hNmIgKgGQgFgEgGgDEgL3hNmQgDgCgEgEQgGgHgIAAEgLXhNNQgEgGgHgFQgDgCgFgEQgFgDgEgCIgEgDEgLhhMdIANgVQAFgNgGgLQAAgBgCgBIAAgBEgI0hF1QgSAEgRAFQhUAZhFA2QioCDBnDYQD/CmAQBPQAFAYgUANIgUAJQgXAUgxAXIgtAUQATAAAagCQAEAAAEgBQBAgGAygRQChg1gZiPQgOhOApgYQAigUA7ATQA0AQAfAeQAhAfghAKQgcAIgKAiQgJAugHAaQgbBpiAApEgF9g5bQgLAIgJAJAGSfSQArg6AEhZQALjXkajfQgngagyguQhihag1hgQiqk2FmkAQidBRiBCEQkBEMCUEJQBtDCAoBbQA8CIAFBiQAGBvg/BeQhBBjiYBgQiZBhhvCWQhqCRgnCaQgnCeArB8QAvCHCJBBQBqBqAPCHQAIBDgOAtQhMjQjXgtQhDgNhJADIg8AHIBIAMQBSAYA1A4QCpC1i7HCQgcBJC9DLQBeBlBkBXQBtCRhBDzQgeBsguBVQgiBOB9DJQA/BlBFBUQAFDxjYhLQhEgYhSg0IhEgwQhwgoAfkOQAKhUAWhhIAVhQQAGj5jXhZQhEgchRgIIhEgDIA6AaQBCAmAnA6QB9C7i9FDQggA2gYA0Qh6EDBLC2QARAoAeAtQAZAmAjAqQBrB+AOAUQAkA0B7B6QCPCQBBBOQD+ExgqEWQgCDNhVCMQgqBIgqAdIMUAMQgdgngghBQhAiBgNh8QgpmRHkjcQILjtDIkAQAfgoAXgpQBXiXgbieQAFhlhBh/QgNgagRgcQgegyglgwIgfgmQhHg2ArhzQANgkAXgnIAUgeIgsASQgzAZgiAkQhvBvBdCgQA2BcgGCKQgGCAg1BmQg2BshKARQhUAShPhwQCJioATjDQAGg+gIg4IgHgtQhfishei9Qi9l4ADhMQADhFB7ivQA7hSAVgdQAggwgHgDQAohrhXh/QgYgigegfEAJYAxGQBUgkBFhNQCoi7hnkxQj/jtgQhwQgEgjATgSIAVgLQAWgeAxgiIAtgbQgWAAgfADQg/AJgzAZQihBMAZDLQAOBugpAjQgiAcg7gbQg0gXgfgrQghgsAhgNQAcgNAKgvQAJhBAHglQAbiWCAg6AF+fpQALgLAJgMEAI1AxTQASgGARgHEALYA7xIAMAfQACAFACAEQAPAnAHAmQAXCHhiBAQgnAZg+AmQguAfgYAdQg4BEgKC3QgGBfgxAcQgqAYg7gdQg3gZgigxQgkgzARglQANgcAHgoQAHguAHgTQAbhOCHhnQCHhng7iJQgQglgmg1QgfgtABgJQAAgDgehKQgghPgDhGQgJjmEoivEgGqBQ0QAGgKAGgLEALiA6tIgNAcQgFATAGAQQAAABACADIAAAAIAAABQAEAIAHAHQADADAFAFQAFAFAEACIAEAEQADAEAEAHQAGAJAIABEAL4A8TIAKAJQAFAFAGAH");
	this.shape.setTransform(125.1764,639.25);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF0000").s().p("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");
	this.shape_1.setTransform(125.1764,639.25);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("Ar4enIAIARIgIAAgALsP8IANABIgBAMIgMAAgAnB+qIAPgNIgPANg");
	this.shape_2.setTransform(135.8875,73.325);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Obstacle_mc, new cjs.Rectangle(-26.7,-126.8,303.8,1532.1), null);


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
	this.instance.setTransform(276.75,76.75,1,1,0,0,180,143.1,51.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:77.1,skewX:7.4995,skewY:187.4995,x:340.75,y:85.35},0).wait(1).to({skewX:14.9989,skewY:194.9989,x:337.7,y:93.8},0).wait(1).to({skewX:4.9991,skewY:184.9991,x:338.25,y:82.5},0).wait(1).to({skewX:-5.0007,skewY:174.9993,x:336.9,y:70.95},0).wait(1).to({skewX:-15.0005,skewY:164.9995,x:333.5,y:59.7},0).wait(1));

	// PlayerLimb_mc
	this.instance_1 = new lib.PlayerLimb_mc();
	this.instance_1.setTransform(145,72.45,1,1,0,0,0,141,47.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({regX:77.1,regY:51.5,rotation:-7.4994,x:83.15,y:85.05},0).wait(1).to({rotation:-14.9989,x:86.4,y:93.1},0).wait(1).to({rotation:-4.9991,x:85.35,y:82.3},0).wait(1).to({rotation:5.0007,x:86.25,y:71.1},0).wait(1).to({rotation:15.0005,x:89.1,y:60.1},0).wait(1));

	// PlayerBody_mc
	this.instance_2 = new lib.PlayerBody_mc();
	this.instance_2.setTransform(213.45,72.45,1,1,0,0,0,68.5,60.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({regY:60.3,scaleY:1.0664,y:72.55},0).wait(1).to({scaleY:1.1328},0).wait(1).to({scaleY:1.0885},0).wait(1).to({scaleY:1.0443,y:72.5},0).wait(1).to({scaleY:1,y:72.55},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,423.9,148.9);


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
	this.instance.setTransform(284.5,67.9,1,1,0,14.9983,-165.0017,136.8,45.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:77.1,regY:51.5,skewX:14.3467,skewY:-165.6533,x:340.6,y:88.6},0).wait(1).to({skewX:13.6945,skewY:-166.3055,x:340.55,y:87.95},0).wait(1).to({skewX:13.0424,skewY:-166.9576,x:340.6,y:87.25},0).wait(1).to({skewX:12.3902,skewY:-167.6098,x:340.55,y:86.65},0).wait(1).to({skewX:11.738,skewY:-168.262,x:340.45,y:85.95},0).wait(1).to({skewX:11.0858,skewY:-168.9142,x:340.5,y:85.4},0).wait(1).to({skewX:10.4336,skewY:-169.5664,x:340.45,y:84.7},0).wait(1).to({skewX:9.7815,skewY:-170.2185,x:340.35,y:84.05},0).wait(1).to({skewX:9.1293,skewY:-170.8707,y:83.35},0).wait(1).to({skewX:8.4771,skewY:-171.5229,x:340.25,y:82.75},0).wait(1).to({skewX:7.8249,skewY:-172.1751,x:340.15,y:82.05},0).wait(1).to({skewX:7.1727,skewY:-172.8273,x:340.05,y:81.35},0).wait(1).to({skewX:6.5206,skewY:-173.4794,x:340,y:80.7},0).wait(1).to({skewX:5.8684,skewY:-174.1316,x:339.9,y:80.05},0).wait(1).to({skewX:5.2162,skewY:-174.7838,x:339.75,y:79.4},0).wait(1).to({skewX:4.564,skewY:-175.436,x:339.7,y:78.7},0).wait(1).to({skewX:3.9118,skewY:-176.0882,x:339.6,y:78.1},0).wait(1).to({skewX:3.2597,skewY:-176.7403,x:339.45,y:77.35},0).wait(1).to({skewX:2.6075,skewY:-177.3925,x:339.35,y:76.7},0).wait(1).to({skewX:1.9553,skewY:-178.0447,x:339.2,y:76},0).wait(1).to({skewX:1.3031,skewY:-178.6969,x:339,y:75.35},0).wait(1).to({skewX:0.6509,skewY:-179.3491,x:338.85,y:74.65},0).wait(1).to({skewX:-0.0012,skewY:-180.0012,x:338.7,y:74},0).wait(1).to({skewX:-0.6534,skewY:-180.6534,x:338.55,y:73.35},0).wait(1).to({skewX:-1.3056,skewY:-181.3056,x:338.3,y:72.65},0).wait(1).to({skewX:-1.9578,skewY:-181.9578,x:338.15,y:71.95},0).wait(1).to({skewX:-2.61,skewY:-182.61,x:338,y:71.25},0).wait(1).to({skewX:-3.2622,skewY:-183.2622,x:337.8,y:70.6},0).wait(1).to({skewX:-3.9143,skewY:-183.9143,x:337.55,y:69.9},0).wait(1).to({skewX:-4.5665,skewY:-184.5665,x:337.35,y:69.25},0).wait(1).to({skewX:-5.2187,skewY:-185.2187,x:337.1,y:68.55},0).wait(1).to({skewX:-5.8709,skewY:-185.8709,x:336.85,y:67.9},0).wait(1).to({skewX:-6.5231,skewY:-186.5231,x:336.6,y:67.15},0).wait(1).to({skewX:-7.1752,skewY:-187.1752,x:336.4,y:66.5},0).wait(1).to({skewX:-7.8274,skewY:-187.8274,x:336.1,y:65.8},0).wait(1).to({skewX:-8.4796,skewY:-188.4796,x:335.85,y:65.1},0).wait(1).to({skewX:-9.1318,skewY:-189.1318,x:335.55,y:64.45},0).wait(1).to({skewX:-9.784,skewY:-189.784,x:335.25,y:63.8},0).wait(1).to({skewX:-10.4361,skewY:-190.4361,x:335.05,y:63.1},0).wait(1).to({skewX:-11.0883,skewY:-191.0883,x:334.7,y:62.5},0).wait(1).to({skewX:-11.7405,skewY:-191.7405,x:334.4,y:61.75},0).wait(1).to({skewX:-12.3927,skewY:-192.3927,x:334.1,y:61.1},0).wait(1).to({skewX:-13.0449,skewY:-193.0449,x:333.75,y:60.4},0).wait(1).to({skewX:-13.697,skewY:-193.697,x:333.45,y:59.75},0).wait(1).to({skewX:-14.3492,skewY:-194.3492,x:333.1,y:59.05},0).wait(1).to({skewX:-15.0014,skewY:-195.0014,x:332.8,y:58.4},0).wait(1));

	// PlayerLimb_mc
	this.instance_1 = new lib.PlayerLimb_mc();
	this.instance_1.setTransform(151.8,67.9,1,1,-14.9983,0,0,140.5,47.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({regX:77.1,regY:51.5,rotation:-14.3467,x:91.45,y:87.55},0).wait(1).to({rotation:-13.6945,x:91.25,y:86.85},0).wait(1).to({rotation:-13.0424,x:91.05,y:86.15},0).wait(1).to({rotation:-12.3902,x:90.95,y:85.45},0).wait(1).to({rotation:-11.738,x:90.8,y:84.7},0).wait(1).to({rotation:-11.0858,x:90.6,y:84.1},0).wait(1).to({rotation:-10.4336,x:90.5,y:83.4},0).wait(1).to({rotation:-9.7815,x:90.4,y:82.65},0).wait(1).to({rotation:-9.1293,x:90.2,y:81.95},0).wait(1).to({rotation:-8.4771,x:90.15,y:81.3},0).wait(1).to({rotation:-7.8249,x:90.05,y:80.5},0).wait(1).to({rotation:-7.1727,x:89.95,y:79.8},0).wait(1).to({rotation:-6.5206,x:89.85,y:79.1},0).wait(1).to({rotation:-5.8684,x:89.75,y:78.4},0).wait(1).to({rotation:-5.2162,x:89.7,y:77.7},0).wait(1).to({rotation:-4.564,x:89.6,y:77},0).wait(1).to({rotation:-3.9118,x:89.55,y:76.3},0).wait(1).to({rotation:-3.2597,x:89.5,y:75.5},0).wait(1).to({rotation:-2.6075,x:89.45,y:74.85},0).wait(1).to({rotation:-1.9553,y:74.05},0).wait(1).to({rotation:-1.3031,x:89.4,y:73.4},0).wait(1).to({rotation:-0.6509,y:72.65},0).wait(1).to({rotation:0.0013,y:71.95},0).wait(1).to({rotation:0.6534,y:71.25},0).wait(1).to({rotation:1.3056,x:89.45,y:70.5},0).wait(1).to({rotation:1.9578,x:89.4,y:69.8},0).wait(1).to({rotation:2.61,y:69.05},0).wait(1).to({rotation:3.2622,x:89.45,y:68.35},0).wait(1).to({rotation:3.9143,x:89.5,y:67.6},0).wait(1).to({rotation:4.5665,x:89.55,y:66.9},0).wait(1).to({rotation:5.2187,x:89.65,y:66.15},0).wait(1).to({rotation:5.8709,x:89.7,y:65.5},0).wait(1).to({rotation:6.5231,x:89.75,y:64.7},0).wait(1).to({rotation:7.1752,x:89.85,y:64},0).wait(1).to({rotation:7.8274,x:89.95,y:63.25},0).wait(1).to({rotation:8.4796,x:90,y:62.55},0).wait(1).to({rotation:9.1318,x:90.15,y:61.9},0).wait(1).to({rotation:9.784,x:90.3,y:61.15},0).wait(1).to({rotation:10.4361,x:90.35,y:60.45},0).wait(1).to({rotation:11.0883,x:90.5,y:59.75},0).wait(1).to({rotation:11.7405,x:90.65,y:59},0).wait(1).to({rotation:12.3927,x:90.8,y:58.3},0).wait(1).to({rotation:13.0449,x:90.95,y:57.55},0).wait(1).to({rotation:13.697,x:91.1,y:56.9},0).wait(1).to({rotation:14.3492,x:91.3,y:56.15},0).wait(1).to({rotation:15.0014,x:91.45,y:55.45},0).wait(1));

	// PlayerBody_mc
	this.instance_2 = new lib.PlayerBody_mc();
	this.instance_2.setTransform(216.25,67.75,1,1,0,0,0,68.5,60.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({regY:60.3,y:67.85},0).wait(46));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1,0.2,434.3,163.70000000000002);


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
	this.instance.setTransform(4.3,4.3,1,1,0,0,0,216.2,83.7);

	this.instance_1 = new lib.PlayerFlappingAnim_mc();
	this.instance_1.setTransform(4.8,-11.4,1,1,0,0,0,211.9,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(6));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-212.9,-75.8,434.3,160.3);


(lib.MoveableObstacles_mc = function(mode,startPosition,loop,reversed) {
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
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(47));

	// ScoreGate
	this.ScoreGate = new lib.ScoreGate_mc();
	this.ScoreGate.name = "ScoreGate";
	this.ScoreGate.setTransform(118.4,908.8,1.2135,1.2135,0,0,0,0,208);

	this.timeline.addTween(cjs.Tween.get(this.ScoreGate).wait(1).to({regY:208.1,x:94.5,y:908.9},0).wait(1).to({x:70.65},0).wait(1).to({x:46.8},0).wait(1).to({x:22.9},0).wait(1).to({x:-0.9},0).wait(1).to({x:-24.75},0).wait(1).to({x:-48.6},0).wait(1).to({x:-72.5},0).wait(1).to({x:-96.35},0).wait(1).to({x:-120.2},0).wait(1).to({x:-144.05},0).wait(1).to({x:-167.95},0).wait(1).to({x:-191.8},0).wait(1).to({x:-215.65},0).wait(1).to({x:-239.5},0).wait(1).to({x:-263.4},0).wait(1).to({x:-287.25},0).wait(1).to({x:-311.1},0).wait(1).to({x:-334.95},0).wait(1).to({x:-358.85},0).wait(1).to({x:-382.7},0).wait(1).to({x:-406.55},0).wait(1).to({x:-430.45},0).wait(1).to({x:-454.3},0).wait(1).to({x:-478.15},0).wait(1).to({x:-502},0).wait(1).to({x:-525.9},0).wait(1).to({x:-549.75},0).wait(1).to({x:-573.6},0).wait(1).to({x:-597.45},0).wait(1).to({x:-621.35},0).wait(1).to({x:-645.2},0).wait(1).to({x:-669.05},0).wait(1).to({x:-692.9},0).wait(1).to({x:-716.8},0).wait(1).to({x:-740.65},0).wait(1).to({x:-764.5},0).wait(1).to({x:-788.35},0).wait(1).to({x:-812.25},0).wait(1).to({x:-836.1},0).wait(1).to({x:-859.95},0).wait(1).to({x:-883.8},0).wait(1).to({x:-907.7},0).wait(1).to({x:-931.55},0).wait(1).to({x:-955.4},0).wait(1).to({x:-979.3},0).wait(1));

	// MovingObstacles
	this.Obstacles = new lib.Obstacle_mc();
	this.Obstacles.name = "Obstacles";
	this.Obstacles.setTransform(125.1,1027.2,1.2135,1.2135,0,0,0,125.1,640);

	this.timeline.addTween(cjs.Tween.get(this.Obstacles).wait(1).to({regX:125.2,regY:639.2,x:101.4,y:1026.2},0).wait(1).to({x:77.55},0).wait(1).to({x:53.7},0).wait(1).to({x:29.8},0).wait(1).to({x:5.95},0).wait(1).to({x:-17.9},0).wait(1).to({x:-41.75},0).wait(1).to({x:-65.65},0).wait(1).to({x:-89.5},0).wait(1).to({x:-113.35},0).wait(1).to({x:-137.2},0).wait(1).to({x:-161.1},0).wait(1).to({x:-184.95},0).wait(1).to({x:-208.8},0).wait(1).to({x:-232.65},0).wait(1).to({x:-256.55},0).wait(1).to({x:-280.4},0).wait(1).to({x:-304.25},0).wait(1).to({x:-328.1},0).wait(1).to({x:-352},0).wait(1).to({x:-375.85},0).wait(1).to({x:-399.7},0).wait(1).to({x:-423.6},0).wait(1).to({x:-447.45},0).wait(1).to({x:-471.3},0).wait(1).to({x:-495.15},0).wait(1).to({x:-519.05},0).wait(1).to({x:-542.9},0).wait(1).to({x:-566.75},0).wait(1).to({x:-590.6},0).wait(1).to({x:-614.5},0).wait(1).to({x:-638.35},0).wait(1).to({x:-662.2},0).wait(1).to({x:-686.05},0).wait(1).to({x:-709.95},0).wait(1).to({x:-733.8},0).wait(1).to({x:-757.65},0).wait(1).to({x:-781.5},0).wait(1).to({x:-805.4},0).wait(1).to({x:-829.25},0).wait(1).to({x:-853.1},0).wait(1).to({x:-876.95},0).wait(1).to({x:-900.85},0).wait(1).to({x:-924.7},0).wait(1).to({x:-948.55},0).wait(1).to({x:-972.45},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1156.8,96.7,1466.4,1859.2);


// stage content:
(lib.perazzacori_7030_1341374_perazza_lab10 = function(mode,startPosition,loop,reversed) {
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
		
		function gravity ()
		{
			exportRoot.Player.y += playerVelocity;
			playerVelocity += stageGravity;
			if (exportRoot.Player.y > 1350)
			{
				exportRoot.gotoAndStop(2);
			}
		}
		
		function collision()
		{
			var pt = exportRoot.Player.localToLocal(0,0, exportRoot.MovingObstacles.Obstacles);
			if (exportRoot.MovingObstacles.Obstacles.hitTest(pt.x,pt.y))
			{
				exportRoot.gotoAndStop(2);
			}	
		}
		
		
		function scoreUpdate()
		{
			var pt = exportRoot.Player.localToLocal(0,0, exportRoot.MovingObstacles.ScoreGate);
			if (exportRoot.MovingObstacles.ScoreGate.hitTest(pt.x,pt.y))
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

	// screen
	this.instance = new lib.Player_mc();
	this.instance.setTransform(367.55,1004.15,1,1,0,0,0,4.2,4.3);

	this.text = new cjs.Text("Flappy \nBat", "150px 'Impact'");
	this.text.textAlign = "center";
	this.text.lineHeight = 185;
	this.text.lineWidth = 465;
	this.text.parent = this;
	this.text.setTransform(389.65,101.85);

	this.StartGame = new lib.StartGames_btn();
	this.StartGame.name = "StartGame";
	this.StartGame.setTransform(366,715.45,1,1,0,0,0,210.7,71);
	new cjs.ButtonHelper(this.StartGame, 0, 1, 1);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#666666").s().p("Eg78Bj3MAAAjHtMB35AAAMAAADHtg");
	this.shape.setTransform(383.675,640.925);

	this.instance_1 = new lib.PlayerFlappingAnim_mc();
	this.instance_1.setTransform(376.45,791,1,1,0,0,0,211.9,72.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.StartGame},{t:this.text,p:{x:389.65,y:101.85,text:"Flappy \nBat",font:"150px 'Impact'",textAlign:"center",lineHeight:184.95,lineWidth:465}},{t:this.instance}]}).to({state:[]},1).to({state:[{t:this.text,p:{x:62.9,y:447.7,text:"Game Over!",font:"140px 'Impact'",textAlign:"",lineHeight:172.8,lineWidth:666}},{t:this.instance_1}]},1).wait(1));

	// ScoreText
	this.ScoreText = new cjs.Text("0", "40px 'Impact'");
	this.ScoreText.name = "ScoreText";
	this.ScoreText.lineHeight = 51;
	this.ScoreText.parent = this;
	this.ScoreText.setTransform(612.9,28.65);

	this.text_1 = new cjs.Text("Score", "40px 'Impact'");
	this.text_1.lineHeight = 51;
	this.text_1.parent = this;
	this.text_1.setTransform(486.7,28.65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.text_1},{t:this.ScoreText}]},1).wait(2));

	// Player_mc
	this.Player = new lib.Player_mc();
	this.Player.name = "Player";
	this.Player.setTransform(371.75,177.4,0.7554,0.7554,0,0,0,214,80.2);
	this.Player._off = true;

	this.timeline.addTween(cjs.Tween.get(this.Player).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// moveableObstacles
	this.MovingObstacles = new lib.MoveableObstacles_mc();
	this.MovingObstacles.name = "MovingObstacles";
	this.MovingObstacles.setTransform(901.3,640,1,1,0,0,0,125.1,640);
	this.MovingObstacles._off = true;

	this.timeline.addTween(cjs.Tween.get(this.MovingObstacles).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// background
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#666666").s().p("Eg78BkLMAAAjIVMB35AAAMAAADIVg");
	this.shape_1.setTransform(383.7,641.125);
	this.shape_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1).to({_off:false},0).wait(2));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(384,640.1,701.8,1315.8000000000002);
// library properties:
lib.properties = {
	id: '17EB302B21E64DF3AC95E04F39479B9A',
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
an.compositions['17EB302B21E64DF3AC95E04F39479B9A'] = {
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