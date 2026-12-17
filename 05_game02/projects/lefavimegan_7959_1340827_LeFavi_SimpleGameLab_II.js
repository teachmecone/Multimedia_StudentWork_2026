(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"lefavimegan_7959_1340827_LeFavi_SimpleGameLab_II_atlas_1", frames: [[0,0,768,1280],[770,0,768,1280]]},
		{name:"lefavimegan_7959_1340827_LeFavi_SimpleGameLab_II_atlas_2", frames: [[770,0,915,687],[1687,0,249,237],[1687,239,249,143],[1687,384,149,163],[1838,384,145,125],[770,689,768,720],[0,0,768,1280]]}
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



(lib.CachedBmp_139 = function() {
	this.initialize(ss["lefavimegan_7959_1340827_LeFavi_SimpleGameLab_II_atlas_2"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.bg = function() {
	this.initialize(ss["lefavimegan_7959_1340827_LeFavi_SimpleGameLab_II_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.bun = function() {
	this.initialize(ss["lefavimegan_7959_1340827_LeFavi_SimpleGameLab_II_atlas_2"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.bunsad = function() {
	this.initialize(ss["lefavimegan_7959_1340827_LeFavi_SimpleGameLab_II_atlas_2"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.face1 = function() {
	this.initialize(ss["lefavimegan_7959_1340827_LeFavi_SimpleGameLab_II_atlas_2"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.face2 = function() {
	this.initialize(ss["lefavimegan_7959_1340827_LeFavi_SimpleGameLab_II_atlas_2"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.flames = function() {
	this.initialize(ss["lefavimegan_7959_1340827_LeFavi_SimpleGameLab_II_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.Helltext = function() {
	this.initialize(ss["lefavimegan_7959_1340827_LeFavi_SimpleGameLab_II_atlas_2"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.startscreen = function() {
	this.initialize(ss["lefavimegan_7959_1340827_LeFavi_SimpleGameLab_II_atlas_2"]);
	this.gotoAndStop(6);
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


(lib.Symbol9 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.bunsad();
	this.instance.setTransform(0,0,1.3783,1.3783);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol9, new cjs.Rectangle(0,0,343.2,197.1), null);


(lib.Symbol8 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.face2();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol8, new cjs.Rectangle(0,0,145,125), null);


(lib.Symbol7 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.face1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol7, new cjs.Rectangle(0,0,149,163), null);


(lib.Symbol6 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Helltext();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol6, new cjs.Rectangle(0,0,768,720), null);


(lib.Symbol5 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.bun();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol5, new cjs.Rectangle(0,0,249,237), null);


(lib.Symbol4 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.flames();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol4, new cjs.Rectangle(0,0,768,1280), null);


(lib.Symbol3 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#430F84").s().p("AAAC5Qg3gBgqhGIgMgWQgZgzgLg9QgEgZgDgaIAAgGQgBgYgBgZIAAgKIAAgVQABgHABgHIAAgNIABAAIAqAEIACAEQAAARAFAfQAGAaAEAOQAOAuAfACQAPABAOgJIAPgMQAagGAXgrIABgFQAIgQAFgSIACgOQAxAEAmgBIAEAAIABAEIAAAAIAAAIIAAAWIAAABIAAACIAAABIAAACIAAAXIAAAPIgBANQgCAWgDAVIAAACIgEARIgCAJQgKAvgTAoQgCAEgDADIgKAVQgYAngcARQgVALgXAAIgCAAgAAug/IgIAEQgJAIgFALQgHAOgEAXQgFAWACAZQABAYAGAVQADARAHALIADAEQAGAKAHACIADABQAMADAMgPIACgEQALgSAEgeQABgOAAgPQACgjgIgdQgHgegNgJQgFgDgEAAQgEAAgDACg");
	this.shape.setTransform(15.45,43.126);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#660099").s().p("ACYCGIgEAAQglABgygEIAAAAQADgUgBgZQgCgggIgWIAAgCIgIgfIgEgKIgCgGQgOgdgWgJQgNgFgbADQgRADgIAHQgMALgKAWQgCAHgBAIQgEAKgEAWIgJAeQgFAYAAAaIgrgEIgBAAIADgWQAIg3ARgvQAFgNAHgNIAAgCIABgBIAAgBIACgDIABgBQAuhZA/ACQA/ABAtBbIAMAbQAAAAABAAQAAABAAAAQABAAAAABQAAAAAAABIACAFQAXA9AFBMQACAEAAAGIgCgEg");
	this.shape_1.setTransform(15.525,13.7488);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AA4DzIgDAAQgGgDgHgJIgDgFQgGgKgEgSQgGgVgBgYQgBgYAEgXQAEgXAHgPQAFgLAJgIIAIgEQAIgEAIAFQAOAJAGAeQAJAegCAkQAAAOgCAOQgEAfgKARIgDAFQgKAMgJAAIgFgBgAglBEQgegCgPgtQgEgOgGgZQgFgfAAgSIgBgEQAAgaAFgYIAJgeQAEgVAEgLQABgIACgHQAKgXAMgKQAIgIARgCQAagEAOAFQAWAJAOAeIACAGIAEAKIAIAgIAAABQAIAWACAhQABAYgDAUIAAABIgCAOQgFARgIARIgBAEQgXArgbAGIgNALQgNAIgOAAIgDAAg");
	this.shape_2.setTransform(14.419,32.186);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol3, new cjs.Rectangle(0,0,30.9,61.7), null);


(lib.Symbol2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#430F84").s().p("AAAC5Qg3gBgqhGIgMgWQgZgzgLg9QgEgZgDgaIAAgGQgBgYgBgZIAAgKIAAgVQABgHABgHIAAgNIABAAIAqAEIACAEQAAARAFAfQAGAaAEAOQAOAuAfACQAPABAOgJIAPgMQAagGAXgrIABgFQAIgQAFgSIACgOQAxAEAmgBIAEAAIABAEIAAAAIAAAIIAAAWIAAABIAAACIAAABIAAACIAAAXIAAAPIgBANQgCAWgDAVIAAACIgEARIgCAJQgKAvgTAoQgCAEgDADIgKAVQgYAngcARQgVALgXAAIgCAAgAAug/IgIAEQgJAIgFALQgHAOgEAXQgFAWACAZQABAYAGAVQADARAHALIADAEQAGAKAHACIADABQAMADAMgPIACgEQALgSAEgeQABgOAAgPQACgjgIgdQgHgegNgJQgFgDgEAAQgEAAgDACg");
	this.shape.setTransform(15.45,43.126);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#660099").s().p("ACYCGIgEAAQglABgygEIAAAAQADgUgBgZQgCgggIgWIAAgCIgIgfIgEgKIgCgGQgOgdgWgJQgNgFgbADQgRADgIAHQgMALgKAWQgCAHgBAIQgEAKgEAWIgJAeQgFAYAAAaIgrgEIgBAAIADgWQAIg3ARgvQAFgNAHgNIAAgCIABgBIAAgBIACgDIABgBQAjhDAtgQIANAAQAOgFAPABQANAAANAEIgNAAQAuAQAkBIIAMAbQAAAAABAAQAAABAAAAQABAAAAABQAAAAAAABIACAFQAXA9AFBMQACAEAAAGIgCgEg");
	this.shape_1.setTransform(15.525,13.7477);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AA4DzIgDAAQgGgDgHgJIgDgFQgGgKgEgSQgGgVgBgYQgBgYAEgXQAEgXAHgPQAFgLAJgIIAIgEQAIgEAIAFQAOAJAGAeQAJAegCAkQAAAOgCAOQgEAfgKARIgDAFQgKAMgJAAIgFgBgAglBEQgegCgPgtQgEgOgGgZQgFgfAAgSIgBgEQAAgaAFgYIAJgeQAEgVAEgLQABgIACgHQAKgXAMgKQAIgIARgCQAagEAOAFQAWAJAOAeIACAGIAEAKIAIAgIAAABQAIAWACAhQABAYgDAUIAAABIgCAOQgFARgIARIgBAEQgXArgbAGIgNALQgNAIgOAAIgDAAg");
	this.shape_2.setTransform(14.419,32.186);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol2, new cjs.Rectangle(0,0,30.9,61.7), null);


(lib.Symbol1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#FFFFFF").s().p("AjQDmQgVgLgMgQQgJgLgFgOQgEgPgBgOQgCgkAUgdQAUgeAjgJQAUgFAXAEIAUAFQAXAIANALQATAPAKAXQALAXgDAYQgCAYgOAVIgDAFQgNARgTAKQgSAKgTACIgFAAIgNABQgcAAgXgNgAAYA9QgSgFgUgHQhJgHg5grIgGgEQgUgRgLgRIgHgOIAAgBQgIgUADgYQAEghAVgWIACgBQAIgSAOgOIAKgKIAGgGQAkgdA7gJQAigEBGAEQAuADAXAHQAgALAXAXQAHAHAGAIIAUAgIAUAdIABACQAOAYgCAaIAAAEQgCAPgLAZIgEAIQgMAZgMAOQgmAthRABIgIAAQgiAAgjgIg");
	this.shape.setTransform(43.427,34.4631);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#660099").s().p("AmSB+QAOhMA9g8IAGgGIADgDQAPgNARgNQB4haCoAAQCpAAB4BaIACABIADACIABACIACABIABABQARANAOAOIAVAWQAdAjAPAnIACAHIAHAVIgBAAIgIABIhsACQACgagOgYIgBgBIgUgdIgUggQgGgIgHgHQgXgXgggKQgXgIgugDQhGgEgiAFQg7AIgkAeIgGAFIgKAKQgOAOgIARIgCACQgVAWgEAgQgDAYAIAVIAAAAQiBADhlgCIgMAAIgBAEIACgKg");
	this.shape_1.setTransform(40.725,15.925);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#430F84").s().p("Ah3CrQhegWhLg4IgCgCIgHgFQgzgogbgvIgGgJIgIgSIAAgBQgJgWgFgWIgCgMIgCgPIgBgYIAAgCIAAgBIAAgBIAAgBIABgXIABgIIABgEIAMAAQBlACCBgCIAHANQALASAUAQIAGAFQA5AsBIAGQAVAIASAFQAnAJAmgBQBRgBAmguQAMgOAMgZIAEgIQALgZACgPIAAgFIBsgCIAIAAIABAAIACANIACAOIACAVIAAAKQAAAZgEAYIgBAFIgCAIQgEANgEAMIgIASQgdA9hCAxIgCACQh4BbipAAQg/AAg4gNgAiihBQgjAJgUAdQgUAdACAjQABAPAEAPQAFAOAJAKQAMARAVALQAdAPAjgDIAFAAQATgCASgKQATgKANgSIADgEQAOgVACgYQADgYgLgWQgKgYgTgPQgNgKgXgJIgUgEQgKgCgKAAQgMAAgLADg");
	this.shape_2.setTransform(40.925,45.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol1, new cjs.Rectangle(0,2.3,81.9,61.7), null);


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
	this.text = new cjs.Text("START", "96px 'Arial'");
	this.text.lineHeight = 109;
	this.text.lineWidth = 256;
	this.text.parent = this;
	this.text.setTransform(94.65,30,2.2221,1.983);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(14,1,1).p("Eg3WgTzMButAAAMAAAAnnMhutAAAg");
	this.shape.setTransform(354.275,126.8);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF3366").s().p("Eg3WAT0MAAAgnnMButAAAMAAAAnng");
	this.shape_1.setTransform(354.275,126.8);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(14,1,1).p("Eg8FgVgMB4LAAAMAAAArAMh4LAAAg");
	this.shape_2.setTransform(354.325,126.8);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FF3366").s().p("Eg8FAVgMAAAgrAMB4LAAAMAAAArAg");
	this.shape_3.setTransform(354.325,126.8);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#CC3366").s().p("Eg3WAT0MAAAgnnMButAAAMAAAAnng");
	this.shape_4.setTransform(354.275,126.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text,p:{scaleX:2.2221,scaleY:1.983,x:94.65,y:30}}]}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.text,p:{scaleX:2.4124,scaleY:2.1529,x:72.45,y:21.7}}]},1).to({state:[{t:this.shape_4},{t:this.shape},{t:this.text,p:{scaleX:2.2221,scaleY:1.983,x:94.65,y:30}}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-37.3,-17.8,783.3,509.90000000000003);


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
	this.shape.graphics.f().s("#350E0E").ss(0.1,1,1).p("EgBZgmFIBZAKIBaALMAAABLsIAAAKIhagKIhZgLMAAAhLsg");
	this.shape.setTransform(48.35,245);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#230E0E").s().p("EAAAAl7IhZgKIBZAKIhZAAIAAgKMAAAhLsIBZAAIBaALIhagLIBaAAIAAALMAAABLrgEAAAgl7g");
	this.shape_1.setTransform(48.35,245);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ScoreGate_mc, new cjs.Rectangle(38.4,0.2,20,489.6), null);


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

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#270054").ss(5,1,1).p("AlaluQDOA3FoC7QFoC5BwCvQAIANAGAMQAAABABABQAAABAAAAQAAABABAAQABABAAABQARAmgGAaQgNA2hzADQgeAAglgCQgBAAgBAAQgGgBgGAAQgBAAgBAAQgBAAgCgBQkngajphJQjphJiLhKQiMhIh6iVQh8iWByhfQBxheDPA4g");
	this.shape.setTransform(110.4744,-3.776);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#B79DD4").s().p("AG0FWIAMABIACAAIAFAAQAbACAYAAIABAAIAAAAIAFAAIAFAAQBzgDANg2QADANgHALQgIAPgcAJQgpAPgxAAQglAAgqgJgAH6FZQgYAAgbgCIgFAAIgCAAIgMgBIgBAAIgBgBIAAABIgDgBQgigHgtgOIhRgbIg/gTQgegKgWgJIgBAAQhcgWhZghQjPhMixh9QhGgygxguQg7g5gjg9Qghg4AQgjQALgZAggLQAZgJAjABQBwADCRA2QBmAlB5A+QBHAkCPBQQB/BHA+AlQBoA9BOA5IA7ApQAbAPAKAIIAHAGIABACIAAABIABABIABACQARAmgGAaQgNA2hzADIgFAAIgFAAIAAAAIgBAAgAG0FWIAAAAg");
	this.shape_1.setTransform(117.9922,0.5108);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#F2E8FF").s().p("AgOEfQjphJiLhKQiMhIh6iVQh8iWByhfQBxheDPA4QDOA3FoC7QFoC5BwCvIAOAZIgHgGQgKgIgbgPIg7gpQhOg5hog9Qg+gmh/hGQiPhQhIgkQh4g+hmglQiRg2hwgDQgjgBgZAJQggALgLAZQgQAjAhA4QAjA9A7A5QAxAuBGAxQCxB+DOBMQBaAhBcAWIABAAQAWAJAeAKIA/ATIBRAbQAtAOAiAHQkngajphJg");
	this.shape_2.setTransform(109.6822,-3.9552);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.PlayerLimb_mc, new cjs.Rectangle(35.8,-45,149.39999999999998,82.5), null);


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
	this.shape.graphics.f().s("#000000").ss(5,1,1).p("EgRghlbMAjBAAAMgPrDK3g");
	this.shape.setTransform(112.075,649.2);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["#FFFFFF","#000000"],[0.247,1],-112,0,112.1,0).s().p("EgRghlbMAjBAAAMgPrDK3g");
	this.shape_1.setTransform(112.075,649.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Obstacle_mc, new cjs.Rectangle(-2.5,-2.5,229.2,1303.4), null);


(lib.sadguy_mc = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Symbol9();
	this.instance.setTransform(171.6,197.1,1,1,0,0,0,171.6,197.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regY:98.5,scaleX:1.0104,scaleY:0.9787,x:171.65,y:100.6},0).wait(1).to({scaleX:1.0209,scaleY:0.9573,y:102.7},0).wait(1).to({scaleX:1.0313,scaleY:0.936,y:104.8},0).wait(1).to({scaleX:1.0418,scaleY:0.9146,x:171.6,y:106.9},0).wait(1).to({scaleX:1.0522,scaleY:0.8933,y:109},0).wait(1).to({scaleX:1.0627,scaleY:0.8719,y:111.1},0).wait(1).to({scaleX:1.0731,scaleY:0.8506,x:171.65,y:113.25},0).wait(1).to({scaleX:1.0836,scaleY:0.8292,y:115.35},0).wait(1).to({scaleX:1.094,scaleY:0.8079,y:117.45},0).wait(1).to({scaleX:1.1045,scaleY:0.7865,y:119.5},0).wait(1).to({scaleX:1.1149,scaleY:0.7652,x:171.6,y:121.6},0).wait(1).to({scaleX:1.1254,scaleY:0.7438,y:123.7},0).wait(1).to({scaleX:1.1358,scaleY:0.7225,y:125.8},0).wait(1).to({scaleX:1.1463,scaleY:0.7011,x:171.65,y:127.95},0).wait(1).to({scaleX:1.1567,scaleY:0.6798,y:130.05},0).wait(1).to({scaleX:1.1671,scaleY:0.6585,y:132.15},0).wait(1).to({scaleX:1.1776,scaleY:0.6371,x:171.6,y:134.25},0).wait(1).to({scaleX:1.188,scaleY:0.6158,y:136.35},0).wait(1).to({scaleX:1.1985,scaleY:0.5944,y:138.45},0).wait(1).to({scaleX:1.2089,scaleY:0.5731,y:140.55},0).wait(1).to({scaleX:1.2194,scaleY:0.5517,x:171.65,y:142.7},0).wait(1).to({scaleX:1.2298,scaleY:0.5304,y:144.8},0).wait(1).to({scaleX:1.2403,scaleY:0.509,y:146.9},0).wait(1).to({scaleX:1.2507,scaleY:0.4877,x:171.6,y:149},0).wait(1).to({scaleX:1.2612,scaleY:0.4663,y:151.1},0).wait(1).to({scaleX:1.2716,scaleY:0.445,y:153.2},0).wait(1).to({scaleX:1.2821,scaleY:0.4236,y:155.3},0).wait(1).to({scaleX:1.268,scaleY:0.4525,x:171.65,y:152.45},0).wait(1).to({scaleX:1.2539,scaleY:0.4813,x:171.6,y:149.6},0).wait(1).to({scaleX:1.2398,scaleY:0.5101,x:171.65,y:146.8},0).wait(1).to({scaleX:1.2256,scaleY:0.5389,x:171.6,y:143.95},0).wait(1).to({scaleX:1.2115,scaleY:0.5677,y:141.05},0).wait(1).to({scaleX:1.1974,scaleY:0.5966,x:171.65,y:138.25},0).wait(1).to({scaleX:1.1833,scaleY:0.6254,x:171.6,y:135.4},0).wait(1).to({scaleX:1.1692,scaleY:0.6542,x:171.65,y:132.6},0).wait(1).to({scaleX:1.1551,scaleY:0.683,x:171.6,y:129.75},0).wait(1).to({scaleX:1.141,scaleY:0.7118,y:126.85},0).wait(1).to({scaleX:1.1269,scaleY:0.7406,x:171.65,y:124.05},0).wait(1).to({scaleX:1.1128,scaleY:0.7695,x:171.6,y:121.2},0).wait(1).to({scaleX:1.0987,scaleY:0.7983,x:171.65,y:118.4},0).wait(1).to({scaleX:1.0846,scaleY:0.8271,x:171.6,y:115.5},0).wait(1).to({scaleX:1.0705,scaleY:0.8559,y:112.65},0).wait(1).to({scaleX:1.0564,scaleY:0.8847,x:171.65,y:109.85},0).wait(1).to({scaleX:1.0423,scaleY:0.9135,x:171.6,y:107},0).wait(1).to({scaleX:1.0282,scaleY:0.9424,x:171.65,y:104.15},0).wait(1).to({scaleX:1.0141,scaleY:0.9712,x:171.6,y:101.3},0).wait(1).to({scaleX:1,scaleY:1,y:98.5},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-48.4,0,440,197.2);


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

	// Layer_7
	this.instance = new lib.Symbol3();
	this.instance.setTransform(128.75,23.8);

	this.instance_1 = new lib.Symbol1();
	this.instance_1.setTransform(70.05,56.9,0.4043,1,0,0,0,41.2,33.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// head
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#270054").ss(5,1,1).p("As6kMQAKgIALgJQAMgIAMgIQApgaAwgZQACgBACgBQAugYAygTQAHgDAHgDQD7hfFHAAQGVAAEfCSQEfCSAADOQAADPkfCSQhUArhfAfQgCAAgCABQgQAFgPAFQhKAVhPAOQhiARhrAGQgzADg0ABQgIAAgJAAQgOgBgMABQgJgBgCAAIAAAAQgdAAgcgBQkHgMjShOQgvgSgsgUQgEgCgEgCQgDgCgDgBQgKgFgKgFQgBgBgCAAQgCgCgDgBQgDgCgDgBQgBgBgCgBQgEgCgFgDQgBAAgBgBQgBgBgBAAQgbgPgYgPQgDgDgEgCQgEgCgDgDQgQgLgPgKQgBgBgBgBQgDgDgEgCQgFgEgEgEQgfgZgYgaQgDgDgDgEAs+kKQACgBACgBAs+kKQAAAAABAAQABgBACgBAuNC9QgJgLgIgMQgCgEgDgDQAAgBgBgBQgDgFgDgGQgCgDgCgEQgCgDgBgCQgCgEgCgEQgag2gDg7QAAgGAAgHQAAhEAgg/QAFgKAGgKQALgSAOgRQAggpAvgmIAAAAQABAAAAgBArXFOQgVgMgTgLQgDgCgDgCQgDgDgEgCQgEgCgDgD");
	this.shape.setTransform(99.65,69.3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#B79DD4").s().p("AGuHEIgcAAIgKgBIAAAAIg5gBQkIgMjRhOQgugSgsgUIgJgEIAJAEIAAAAIgJgEIgFgDIgUgKIgDgBIgGgDIgFgDIgDgCIgJgFIgDgBIgBgBQgbgPgYgPIgHgFIgHgEIgfgWIgCgCIgHgFIgKgIQgegZgYgaIgGgHIgCgCIgFgGIgFgGIgRgXIgFgHIgBgCIgHgLIgDgHIgDgFIgEgIQgag2gDg6IAAgNQAAhFAgg+IALgVQALgSANgRQAggpAwglIAAgBIABAAIAAgBIADgCIAWgQIAYgRQAogaAxgZIAEgCQAugXAygUIAOgFIgOAFIAOgGIAAABIgBADQgLAegoAiQgyAqgMAQQgXAggIAyQgEAbgBBBIgBBhQABA2AKAoIAAABIABAEQAeAiAmAoQBbBcBFAyQA8ArBTApIAAAAIAIACQB8AmBvARIANABIAoAFIA3AHQAeAFAWAKIAKAFIAkgGQAGAKAKAJIAAABQgyACg0ABIgRAAgAkqEeIgngXIgGgEIAGAEIgGgEIAAAAIgHgFIgHgEIAHAEIAHAFQAYAPAbAPIgGgDgAoHBPIAAgBIAEAIIgEgHgAmNk8IgDACIAAABIADgDgAmNk8IAAAAg");
	this.shape_1.setTransform(56.6875,74.075);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#270054").s().p("AgFAvQgCgEAAgGIAAgJQgcAAgLgGQgSgIgEgSQgEgUAOgOQAJgJARgDQAIgBAXgBQAWAAAGABQAQACAKAIQAPALAAASQABARgOAMQgLAJgTACIgOAAQABAKgBAEIgDAHQgCADgEAAIgBABQgEAAgCgGgACBAoQgGgBgDgHIAAgCIABgCIAAgEIADgDQADgDAEABIAAgBQAFABACACQACACABAFIgBAHQgDAFgFAAIgDAAgAh9AdIgFgBQgCgCgBgGIAAgCIACgEQADgDACAAIACAAQAFABADAEIABADQAAAEgDAEIgDACIgCABIgCgBgAiZAAIgFgDIgBgEIABgFIABgCQAEgDACABIAAgBQAEABACABIACAFIABADIgCADIgDADQAAABAAAAQgBAAAAAAQgBAAAAAAQgBAAAAAAIgDAAgACXgCQgFAAgDgFIgBgFQAAgEADgCIAEgCIADgBQAGABACAGQABAGgEAEQAAABgBAAQAAAAAAABQgBAAAAAAQgBAAAAAAIgCAAIgBAAgABkgFQgDgDABgFIACgFQACgCADAAIACgBQAEABACACQACAEAAACIAAAEIgCADIgDADIgEAAQgEgBgCgCgAhmgFQgDgDABgFIACgFQACgCADAAIACgBQAEABACACQACAEAAACIAAAEIgCADIgDADIgEAAQgEgBgCgCg");
	this.shape_2.setTransform(107.2688,87.9571);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F2E8FF").s().p("AgEHyQgKgKgGgKIgkAGIgKgFQgWgKgegFIg3gGIgogFIgNgCQhvgRh8glIgIgDIAAAAQhTgog9gsQhFgyhbhcQgngngdgiIgBgEIAAgCQgKgogBg2IABhhQABhAAEgbQAIgzAXggQAMgPAygqQAogiALgeIABgEQD6hgFJAAQGUAAEfCSQEfCTAADOQAADPkfCSQhVArheAeIgEACIggAJQhJAVhPAOQhjAShqAGgAhQCKQgRADgJAJQgOAOAEATQAEAUASAIQALAFAcAAIAAAKQAAAGACAEQADAGAFgBQAEAAACgEIADgGQAAgFAAgJIAOgBQATgCAKgJQAOgMgBgSQAAgRgPgMQgJgIgQgBQgGgBgXAAQgXAAgIACgABMDRIgDAEIAAADIgBACIAAACQADAIAGAAQAHACAEgGIABgIQgBgFgCgCQgCgCgFgBIAAABIgCAAQgDAAgCACgAizDLIgCADIAAADQABAFACACIAFACQAAAAABAAQAAAAABAAQAAAAABAAQAAAAABAAIADgDQADgEAAgDIgBgEQgDgEgFgBIgCABIAAAAQgCAAgDADgAjNCuIgBACIgBAFIABADIAFAEQAEABACgCIADgDIACgEIgBgDIgCgEQgCgCgEgBIAAABIgBAAQgCAAgDADgABlCnIgEACQgDADAAAEIABAFQADAEAFAAQAAAAAAABQABAAAAAAQAAAAABAAQAAgBABAAQAAAAABAAQAAAAABAAQAAAAAAgBQAAAAABAAQAEgEgBgGQgCgGgGgBIgDAAgAA5CnQgDAAgCACIgCAFQgBAGADADQACACAEABIAEgBIADgCIACgDIAAgEQAAgDgCgDQgCgCgEgBgAiRCnQgDAAgCACIgCAFQgBAGADADQACACAEABIAEgBIADgCIACgDIAAgEQAAgDgCgDQgCgCgEgBg");
	this.shape_3.setTransform(112.0938,69.1375);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// bod
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#270054").ss(5,1,1).p("Am+gVQAHgCAGADIDXALIKZAg");
	this.shape_4.setTransform(87.7,114.6356);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#B79DD4").s().p("AjhExQgSgBgNgKQgMgKgLgdQguh8gMiFIgBgWQgGhWAJhUIACgLIAAAAIABgIIABgHIACgMIAFgiIABgDIAAgDIAAAAIABgBQABgRgFgIIgEgEIAAgBIgDgBIDXAKIgIADQgeAPgaAhQgKANgMAUQgNBPAIBNQAJBXAoBZQAVAwAZAeIgBADIgCADIgFAKQgHAPgKAOIgDAGIgCADQgZAigYALQgNAGgPAAIgEAAgAnSB8QgfgIgcgTQgLgIgDgHQgDgFAAgMQAAgUACgJQAGghAjgiIABgCQARgQARgJQAXgMATAEQAFADAFAHIAHALQAHAJAHAEIAAAHQADA8AOBEIgDAEQgHAPgGADQgFAEgMABIgMAAQgZAAgWgGgAAvggQg9gbgggdQgMgLgDgJQgDgHACgIQACgJAGgGQAMgMASAFQAEABAGAEIgGAFIgDAEIgBACIAAAAQgDAIADAHQADAEAGADIAKAFIANAJIANAKQASAOAbAMIAxATQAZAJAMADQAYAEATgGIABgBIABAAIACgBIABAAIAEgCIACgBIADgCQgBAKgKAGQgHAFgNADQgOADgPAAQgsAAg6gYgAG3g0QgPgGgFgDQgPgMAEgUQADgIAGgGIACgCQABAGAFAGQADAFANAHIAjAUIgCAVIAAANQgXgPgMgGgAIahEIgXgPIgigXQAfANAfAbIgFgCg");
	this.shape_5.setTransform(77.725,143.1184);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#F2E8FF").s().p("AC4EQQgLgCgLgSQgVgggNgYIgOgXQgJgNgKgGQgKgGgQgDIgbgBIiNgBIgFAAIgNgBIgbAAIgrAAIgEAAIgxgBQgaAAgLAIQgKAIgJAbQgFATgIARIgBACQgZgfgVgwQgohYgJhYQgIhMANhQQAMgUAKgNQAaghAegOIAIgDIKZAgIADAIQAIAWgEARQALAOAOAaQAQAeAGATQAIAegJAXQgDAJgFACQgDADgDAAIAEgBQgNAIgVgIIgSgJIAFADQgfgbgfgNIgMgIIgGgEIgEgCQgOgHgHAAQgMAAgFAJQgCAEABAFIgDABQgGAGgDAJQgEATAPAMQAFAEAPAGQAMAFAXAQIgBAUIABApIAAAYQAAAfgCAUQgIBagzAsQgOAMgMAAIgHgBgAj6h0QgGAGgCAIQgCAIADAIQADAIAMALQAgAeA+AaQBOAgA1gLQANgDAGgFQAKgFABgKIgDACIgCAAIgEACIALgFQAJgGAHgKIABgBIABgBQANgQAFgWQAEgRgCgOQgCgLgJgOQgFgHgKgKIgPgRIgQgVQgMgQgEgDQgMgJgKAGQgLAGACARQACARASAUIAVAXQAKANAGALQAFAKAAAFQgBAEgHANIgEAIQgDAFgDACQgGAEgJAAQgSAAgegLQg5gUgcgVQgTgQgGgDQgQgIgOAFIAAABQgFgEgFgCIgKgBQgLAAgJAJg");
	this.shape_6.setTransform(97.3011,140.9619);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#270054").s().p("AkpFIQgYgLgRgdQgLgUgLgkQgQgzgLgqIgFADQgZAQgsgEQhCgFg3goQgYgSgHgQQgFgOAAgVQgBgaAEgRQAHgmAignQA1g9A9gEQAQgBALAGQAHAFAIALIAAABIADguQADglALhRQADgZAIgKQAGgIAJgCIABgBQAIgBAGADIACACIABAAIADAEQAGAIgCARIAAACIAAgBIgBAEIAAADIgGAiIgBALIgCAHIgBAIIABAAIgCAMQgJBTAFBWIACAXQALCFAvB8QALAcAMAKQAMALASABQARABAQgIQAYgLAYgiIACgDIAEgFQAJgPAIgPIAFgKIACgDIABgCIAAgCQAIgSAGgSQAIgbAKgIQALgIAaAAIAxABIAEAAIAqAAIAbAAIAOAAIAFAAICNACIAcABQAPADAKAGQAKAGAJANIAOAXQAOAYAUAgQAMASAKACQAPAFATgQQAzgsAIhaQACgUAAgfIgBgYIAAgoIAAgWIABgMIACgVIgjgUQgNgIgEgFQgEgGgBgGQAAgEACgEQAEgJAMAAQAHAAAOAHIAFACIAFAEIAMAHIAiAXIAYAPIARAJQAWAIAMgIIgEABQAEgBADgCQAEgCAEgJQAJgXgJgeQgFgTgRgeQgNgagLgOQAEgRgIgWIgDgIIgBAAQAHgDAHACQAMADALAPQAJAMAGALQAgA1AKAmQAJAhgFAXQgEAOgGANQgJARgKAIQgSAOgWgEQgLgCgTgLIgNgIIgBAHQgBAgAABBQgCA6gKAmQgNAtgaAlQgXAhgbAPQghATgigKQghgKgagsQgZgxgRgVQiMgGiVACQgLAAgHAEQgGADgHAPIgaBAQgRAjgWATQgWAUgmANQgcAKgYAAQgSAAgQgGgAnshVQgQAJgRARIgCABQgjAjgFAgQgCAKAAATQAAAMACAFQAEAIALAHQAcATAeAIQAdAIAfgCQAMgBAFgDQAFgEAIgOIACgFQgNhEgDg7IAAgIQgIgEgGgJIgIgLQgFgGgEgEIgJgBQgQAAgSAJgAB9g1QgMgCgagJIgxgTQgagMgSgOIgNgKIgOgJIgKgFQgGgEgCgEQgEgGADgIIAAgBIABgBIADgFIAGgEIABgBQANgFARAIQAFADASAQQAcAVA6AUQAdALASAAQAKAAAGgEQADgCADgFIAFgIQAHgNAAgEQABgFgFgKQgGgLgMgNIgUgXQgSgUgDgRQgCgRALgGQAKgGANAJQAEADAMAQIAQAVIAQARQAJAKAFAHQAJAOACALQADAOgEARQgGAWgNAQIAAABIgBABQgIAJgJAGIgKAGIgBAAIgCABIgBABIgCAAQgKAEgNAAQgJAAgKgCg");
	this.shape_7.setTransform(80.4543,145.7964);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.PlayerBody_mc, new cjs.Rectangle(-0.7,16.9,200.79999999999998,162.29999999999998), null);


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
	this.instance.setTransform(124.7,2254.3,1,1,180,0,0,112,649.2);

	this.instance_1 = new lib.Obstacle_mc();
	this.instance_1.setTransform(102.55,649.2,1,1,0,0,0,112,649.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Obstacles_mc, new cjs.Rectangle(-11.9,-2.5,251.1,2908.5), null);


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
	this.ScoreGate.setTransform(112.05,944.5,1,0.6226,0,0,0,48.2,292);

	this.timeline.addTween(cjs.Tween.get(this.ScoreGate).wait(1).to({regX:48.4,regY:245,scaleY:0.6227,x:89.75,y:915.45},0).wait(1).to({x:67.3,y:915.65},0).wait(1).to({x:44.9,y:915.9},0).wait(1).to({x:22.45,y:916.1},0).wait(1).to({x:-0.05,y:916.35},0).wait(1).to({x:-22.5,y:916.55},0).wait(1).to({x:-44.95,y:916.75},0).wait(1).to({x:-67.4,y:917},0).wait(1).to({x:-89.85,y:917.2},0).wait(1).to({x:-112.35,y:917.45},0).wait(1).to({x:-134.8,y:917.65},0).wait(1).to({x:-157.25,y:917.9},0).wait(1).to({x:-179.7,y:918.1},0).wait(1).to({x:-202.15,y:918.3},0).wait(1).to({x:-224.65,y:918.55},0).wait(1).to({x:-247.1,y:918.75},0).wait(1).to({x:-269.55,y:919},0).wait(1).to({x:-292,y:919.2},0).wait(1).to({x:-314.45,y:919.4},0).wait(1).to({x:-336.95,y:919.65},0).wait(1).to({x:-359.4,y:919.85},0).wait(1).to({x:-381.85,y:920.1},0).wait(1).to({x:-404.3,y:920.3},0).wait(1).to({x:-426.8,y:920.55},0).wait(1).to({x:-449.25,y:920.75},0).wait(1).to({x:-471.7,y:920.95},0).wait(1).to({x:-494.15,y:921.2},0).wait(1).to({x:-516.6,y:921.4},0).wait(1).to({x:-539.1,y:921.65},0).wait(1).to({x:-561.55,y:921.85},0).wait(1).to({x:-584,y:922.1},0).wait(1).to({x:-606.45,y:922.3},0).wait(1).to({x:-628.9,y:922.5},0).wait(1).to({x:-651.4,y:922.75},0).wait(1).to({x:-673.85,y:922.95},0).wait(1).to({x:-696.3,y:923.2},0).wait(1).to({x:-718.75,y:923.4},0).wait(1).to({x:-741.2,y:923.65},0).wait(1).to({x:-763.7,y:923.85},0).wait(1).to({x:-786.15,y:924.05},0).wait(1).to({x:-808.6,y:924.3},0).wait(1).to({x:-831.05,y:924.5},0).wait(1).to({x:-853.5,y:924.75},0).wait(1).to({x:-876,y:924.95},0).wait(1).to({x:-898.45,y:925.2},0).wait(1).to({x:-920.9,y:925.4},0).wait(1).to({x:-943.35,y:925.6},0).wait(1));

	// MovingObstacles
	this.Obstacles = new lib.Obstacles_mc();
	this.Obstacles.name = "Obstacles";
	this.Obstacles.setTransform(112,1067.05,1,1,0,0,0,112,1597.9);

	this.timeline.addTween(cjs.Tween.get(this.Obstacles).wait(1).to({regX:113.6,regY:1451.8,x:91.15,y:920.95},0).wait(1).to({x:68.7},0).wait(1).to({x:46.25},0).wait(1).to({x:23.8},0).wait(1).to({x:1.3},0).wait(1).to({x:-21.15},0).wait(1).to({x:-43.6},0).wait(1).to({x:-66.05},0).wait(1).to({x:-88.5},0).wait(1).to({x:-111},0).wait(1).to({x:-133.45},0).wait(1).to({x:-155.9},0).wait(1).to({x:-178.35},0).wait(1).to({x:-200.8},0).wait(1).to({x:-223.3},0).wait(1).to({x:-245.75},0).wait(1).to({x:-268.2},0).wait(1).to({x:-290.65},0).wait(1).to({x:-313.1},0).wait(1).to({x:-335.6},0).wait(1).to({x:-358.05},0).wait(1).to({x:-380.5},0).wait(1).to({x:-402.95},0).wait(1).to({x:-425.45},0).wait(1).to({x:-447.9},0).wait(1).to({x:-470.35},0).wait(1).to({x:-492.8},0).wait(1).to({x:-515.25},0).wait(1).to({x:-537.75},0).wait(1).to({x:-560.2},0).wait(1).to({x:-582.65},0).wait(1).to({x:-605.1},0).wait(1).to({x:-627.55},0).wait(1).to({x:-650.05},0).wait(1).to({x:-672.5},0).wait(1).to({x:-694.95},0).wait(1).to({x:-717.4},0).wait(1).to({x:-739.85},0).wait(1).to({x:-762.35},0).wait(1).to({x:-784.8},0).wait(1).to({x:-807.25},0).wait(1).to({x:-829.7},0).wait(1).to({x:-852.15},0).wait(1).to({x:-874.65},0).wait(1).to({x:-897.1},0).wait(1).to({x:-919.55},0).wait(1).to({x:-942},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1067.5,-533.3,1306.7,2908.5);


(lib.hellsymbol_mc = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Symbol6();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:384,regY:360,scaleX:1.0023,scaleY:1.0023,x:384.2,y:360.3},0).wait(1).to({scaleX:1.0046,scaleY:1.0046,x:384.4,y:360.5},0).wait(1).to({scaleX:1.007,scaleY:1.007,x:384.55,y:360.75},0).wait(1).to({scaleX:1.0093,scaleY:1.0093,x:384.7,y:361},0).wait(1).to({scaleX:1.0116,scaleY:1.0116,x:384.9,y:361.2},0).wait(1).to({scaleX:1.0139,scaleY:1.0139,x:385.1,y:361.45},0).wait(1).to({scaleX:1.0162,scaleY:1.0162,x:385.25,y:361.7},0).wait(1).to({scaleX:1.0185,scaleY:1.0185,x:385.4,y:361.9},0).wait(1).to({scaleX:1.0209,scaleY:1.0209,x:385.6,y:362.15},0).wait(1).to({scaleX:1.0232,scaleY:1.0232,x:385.75,y:362.4},0).wait(1).to({scaleX:1.0255,scaleY:1.0255,x:385.95,y:362.6},0).wait(1).to({scaleX:1.0278,scaleY:1.0278,x:386.15,y:362.9},0).wait(1).to({scaleX:1.0301,scaleY:1.0301,x:386.25,y:363.15},0).wait(1).to({scaleX:1.0324,scaleY:1.0324,x:386.45,y:363.4},0).wait(1).to({scaleX:1.0348,scaleY:1.0348,x:386.65,y:363.6},0).wait(1).to({scaleX:1.0371,scaleY:1.0371,x:386.8,y:363.85},0).wait(1).to({scaleX:1.0394,scaleY:1.0394,x:386.95,y:364.1},0).wait(1).to({scaleX:1.0417,scaleY:1.0417,x:387.15,y:364.3},0).wait(1).to({scaleX:1.044,scaleY:1.044,x:387.3,y:364.55},0).wait(1).to({scaleX:1.0463,scaleY:1.0463,x:387.5,y:364.8},0).wait(1).to({scaleX:1.0487,scaleY:1.0487,x:387.7,y:365},0).wait(1).to({scaleX:1.051,scaleY:1.051,x:387.85,y:365.25},0).wait(1).to({scaleX:1.0489,scaleY:1.0489,x:387.7,y:365.05},0).wait(1).to({scaleX:1.0469,scaleY:1.0469,x:387.55,y:364.85},0).wait(1).to({scaleX:1.0449,scaleY:1.0449,x:387.4,y:364.65},0).wait(1).to({scaleX:1.0428,scaleY:1.0428,x:387.25,y:364.4},0).wait(1).to({scaleX:1.0408,scaleY:1.0408,x:387.05,y:364.25},0).wait(1).to({scaleX:1.0387,scaleY:1.0387,x:386.95,y:364},0).wait(1).to({scaleX:1.0367,scaleY:1.0367,x:386.8,y:363.8},0).wait(1).to({scaleX:1.0347,scaleY:1.0347,x:386.6,y:363.55},0).wait(1).to({scaleX:1.0326,scaleY:1.0326,x:386.5,y:363.4},0).wait(1).to({scaleX:1.0306,scaleY:1.0306,x:386.3,y:363.15},0).wait(1).to({scaleX:1.0285,scaleY:1.0285,x:386.15,y:362.95},0).wait(1).to({scaleX:1.0265,scaleY:1.0265,x:386.05,y:362.75},0).wait(1).to({scaleX:1.0245,scaleY:1.0245,x:385.85,y:362.55},0).wait(1).to({scaleX:1.0224,scaleY:1.0224,x:385.7,y:362.3},0).wait(1).to({scaleX:1.0204,scaleY:1.0204,x:385.55,y:362.15},0).wait(1).to({scaleX:1.0184,scaleY:1.0184,x:385.4,y:361.9},0).wait(1).to({scaleX:1.0163,scaleY:1.0163,x:385.25,y:361.7},0).wait(1).to({scaleX:1.0143,scaleY:1.0143,x:385.1,y:361.5},0).wait(1).to({scaleX:1.0122,scaleY:1.0122,x:384.95,y:361.3},0).wait(1).to({scaleX:1.0102,scaleY:1.0102,x:384.75,y:361.05},0).wait(1).to({scaleX:1.0082,scaleY:1.0082,x:384.65,y:360.9},0).wait(1).to({scaleX:1.0061,scaleY:1.0061,x:384.5,y:360.65},0).wait(1).to({scaleX:1.0041,scaleY:1.0041,x:384.3,y:360.45},0).wait(1).to({scaleX:1.002,scaleY:1.002,x:384.2,y:360.25},0).wait(1).to({scaleX:1,scaleY:1,x:384,y:360},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-15.7,-13.1,807.1,756.7);


(lib.flames_mc = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Symbol4();
	this.instance.setTransform(384,726.4,1,1,0,0,0,384,640);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({y:721.75},0).wait(1).to({y:717.1},0).wait(1).to({y:712.45},0).wait(1).to({y:707.8},0).wait(1).to({y:703.2},0).wait(1).to({y:698.55},0).wait(1).to({y:693.9},0).wait(1).to({y:689.25},0).wait(1).to({y:684.65},0).wait(1).to({y:680},0).wait(1).to({y:675.35},0).wait(1).to({y:670.7},0).wait(1).to({y:666.05},0).wait(1).to({y:661.45},0).wait(1).to({y:656.8},0).wait(1).to({y:652.15},0).wait(1).to({y:647.5},0).wait(1).to({y:642.9},0).wait(1).to({y:645.75},0).wait(1).to({y:648.65},0).wait(1).to({y:651.5},0).wait(1).to({y:654.4},0).wait(1).to({y:657.25},0).wait(1).to({y:660.15},0).wait(1).to({y:663.05},0).wait(1).to({y:665.9},0).wait(1).to({y:668.8},0).wait(1).to({y:671.65},0).wait(1).to({y:674.55},0).wait(1).to({y:677.45},0).wait(1).to({y:680.3},0).wait(1).to({y:683.2},0).wait(1).to({y:686.05},0).wait(1).to({y:688.95},0).wait(1).to({y:691.8},0).wait(1).to({y:694.7},0).wait(1).to({y:697.6},0).wait(1).to({y:700.45},0).wait(1).to({y:703.35},0).wait(1).to({y:706.2},0).wait(1).to({y:709.1},0).wait(1).to({y:712},0).wait(1).to({y:714.85},0).wait(1).to({y:717.75},0).wait(1).to({y:720.6},0).wait(1).to({y:723.5},0).wait(1).to({y:726.4},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,2.9,768,1363.5);


(lib.face1_1 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Symbol8();
	this.instance.setTransform(-530.8,39.35,1,1,0,0,0,72.5,62.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({rotation:9.9999,x:-530.75,y:39.4},0).wait(1).to({rotation:19.9998,x:-530.8},0).wait(1).to({rotation:29.9998,x:-530.75},0).wait(1).to({rotation:39.9997},0).wait(1).to({rotation:49.9996,x:-530.8,y:39.35},0).wait(1).to({rotation:59.9995,y:39.4},0).wait(1).to({rotation:47.9996},0).wait(1).to({rotation:35.9997,y:39.35},0).wait(1).to({rotation:23.9998,x:-530.75,y:39.4},0).wait(1).to({rotation:11.9999,x:-530.8,y:39.35},0).wait(1).to({rotation:0},0).wait(5));

	// Layer_1
	this.instance_1 = new lib.Symbol7();
	this.instance_1.setTransform(74.5,81.5,1,1,0,0,0,74.5,81.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({rotation:-4.9999},0).wait(1).to({rotation:-9.9997,y:81.45},0).wait(1).to({rotation:-14.9996},0).wait(1).to({rotation:-19.9995},0).wait(1).to({rotation:-24.9993},0).wait(1).to({rotation:-29.9992,y:81.5},0).wait(1).to({rotation:-23.9994,y:81.45},0).wait(1).to({rotation:-17.9995,x:74.55,y:81.5},0).wait(1).to({rotation:-11.9997,x:74.5,y:81.45},0).wait(1).to({rotation:-5.9998},0).wait(1).to({rotation:0,y:81.5},0).wait(5));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-626.5,-56.3,806.3,245.7);


(lib.bunspin_mc = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Symbol5();
	this.instance.setTransform(124.5,212.9,1,1,0,0,0,124.5,212.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regY:118.5,y:112.85},0).wait(1).to({y:107.15},0).wait(1).to({y:101.45},0).wait(1).to({y:107.15},0).wait(1).to({y:112.85},0).wait(1).to({y:118.5},0).wait(5));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,-17,249,254);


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

	// PlayerBody_mc
	this.instance = new lib.PlayerBody_mc();
	this.instance.setTransform(220.55,131.05,1,1,0,0,0,91.7,91.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:99.7,regY:98,scaleX:0.9248,scaleY:1.0273,x:227.95,y:137.5},0).wait(1).to({scaleX:0.8495,scaleY:1.0545,x:227.35,y:137.7},0).wait(1).to({scaleX:0.8997,scaleY:1.0363,x:227.75,y:137.55},0).wait(1).to({scaleX:0.9498,scaleY:1.0182,x:228.15,y:137.45},0).wait(1).to({scaleX:1,scaleY:1,x:228.55,y:137.35},0).wait(1));

	// PlayerLimb_mc
	this.instance_1 = new lib.PlayerLimb_mc();
	this.instance_1.setTransform(324.05,5.5,1,1,0,-29.9992,150.0008,108.1,-3.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({regX:110.5,regY:-3.8,skewX:-14.9996,skewY:165.0004,x:339.75,y:22.5},0).wait(1).to({skewX:0,skewY:180,x:358.15,y:38.75},0).wait(1).to({skewX:-9.9997,skewY:170.0003,x:345.9,y:27.85},0).wait(1).to({skewX:-19.9995,skewY:160.0005,x:333.65,y:17.05},0).wait(1).to({skewX:-29.9992,skewY:150.0008,x:321.6,y:6.1},0).wait(1));

	// PlayerLimb_mc
	this.instance_2 = new lib.PlayerLimb_mc();
	this.instance_2.setTransform(125.15,14,0.8769,0.8769,29.9964,0,0,109.5,-3.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({regX:110.5,regY:-3.8,rotation:14.9987,x:110.35,y:31.7},0).wait(1).to({rotation:0,x:94.7,y:49.1},0).wait(1).to({rotation:9.9991,x:105.1,y:37.45},0).wait(1).to({rotation:19.9982,x:115.55,y:25.95},0).wait(1).to({rotation:29.9973,x:125.95,y:14.3},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(29.3,-66.9,403.5,290.3);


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

	// Layer_4
	this.instance = new lib.Symbol1();
	this.instance.setTransform(212.65,89.6,0.4043,1,0,0,0,41.2,33.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:40.9,regY:33.1,scaleX:0.4172,x:212.3,y:89.5},0).wait(1).to({scaleX:0.4301,x:212.1},0).wait(1).to({scaleX:0.4431,x:211.9},0).wait(1).to({scaleX:0.456,x:211.7},0).wait(1).to({scaleX:0.4689,x:211.55},0).wait(1).to({scaleX:0.4818,x:211.3},0).wait(1).to({scaleX:0.4947,x:211.15},0).wait(1).to({scaleX:0.5076,x:210.9},0).wait(1).to({scaleX:0.5205,x:210.75},0).wait(1).to({scaleX:0.5334,x:210.5},0).wait(1).to({scaleX:0.5463,x:210.3},0).wait(1).to({scaleX:0.5592,x:210.1},0).wait(1).to({scaleX:0.5721,x:209.9},0).wait(1).to({scaleX:0.585,x:209.75},0).wait(1).to({scaleX:0.598,x:209.5},0).wait(1).to({scaleX:0.6109,x:209.35},0).wait(1).to({scaleX:0.6238,x:209.1},0).wait(1).to({scaleX:0.6367,x:208.95},0).wait(1).to({scaleX:0.6496,x:208.7},0).wait(1).to({scaleX:0.6625,x:208.5},0).wait(1).to({scaleX:0.6754,x:208.3},0).wait(1).to({scaleX:0.6883,x:208.1},0).wait(1).to({scaleX:0.7012,x:207.95},0).wait(1).to({scaleX:0.7141,x:207.7},0).wait(1).to({scaleX:0.727,x:207.55},0).wait(1).to({scaleX:0.7399,x:207.3},0).wait(1).to({scaleX:0.7529,x:207.15},0).wait(1).to({scaleX:0.7658,x:206.9},0).wait(1).to({scaleX:0.7787,x:206.7},0).wait(1).to({scaleX:0.7916,x:206.55},0).wait(1).to({scaleX:0.8045,x:206.3},0).wait(1).to({scaleX:0.8174,x:206.15},0).wait(1).to({scaleX:0.8303,x:205.9},0).wait(1).to({scaleX:0.8432,x:205.75},0).wait(1).to({scaleX:0.8561,x:205.5},0).wait(1).to({scaleX:0.869,x:205.35},0).wait(1).to({scaleX:0.8819,x:205.1},0).wait(1).to({scaleX:0.8948,x:204.95},0).wait(1).to({scaleX:0.9078,x:204.75},0).wait(1).to({scaleX:0.9207,x:204.5},0).wait(1).to({scaleX:0.9336,x:204.35},0).wait(1).to({scaleX:0.9465,x:204.1},0).wait(1).to({scaleX:0.9594,x:203.95},0).wait(1).to({scaleX:0.9723,x:203.7},0).wait(1).to({scaleX:0.9852,x:203.55},0).wait(1).to({scaleX:0.9981,x:203.3},0).wait(1).to({scaleX:1.011,x:203.15},0).wait(1));

	// Layer_3
	this.instance_1 = new lib.Symbol2();
	this.instance_1.setTransform(286.8,87.25,1,1,0,0,0,15.5,30.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({regX:15.4,scaleX:1.0314,x:286.9},0).wait(1).to({scaleX:1.0628,x:287.05},0).wait(1).to({scaleX:1.0942,x:287.25},0).wait(1).to({scaleX:1.1256,x:287.45},0).wait(1).to({scaleX:1.157,x:287.65},0).wait(1).to({scaleX:1.1884,x:287.85},0).wait(1).to({scaleX:1.2198,x:288.05},0).wait(1).to({scaleX:1.2512,x:288.2},0).wait(1).to({scaleX:1.2826,x:288.4},0).wait(1).to({scaleX:1.314,x:288.65},0).wait(1).to({scaleX:1.3454,x:288.8},0).wait(1).to({scaleX:1.3768,x:289},0).wait(1).to({scaleX:1.4082,x:289.2},0).wait(1).to({scaleX:1.4396,x:289.35},0).wait(1).to({scaleX:1.471,x:289.6},0).wait(1).to({scaleX:1.5024,x:289.8},0).wait(1).to({scaleX:1.5338,x:289.95},0).wait(1).to({scaleX:1.5652,x:290.15},0).wait(1).to({scaleX:1.5966,x:290.4},0).wait(1).to({scaleX:1.628,x:290.55},0).wait(1).to({scaleX:1.6594,x:290.75},0).wait(1).to({scaleX:1.6908,x:290.95},0).wait(1).to({scaleX:1.7222,x:291.1},0).wait(1).to({scaleX:1.7536,x:291.35},0).wait(1).to({scaleX:1.785,x:291.55},0).wait(1).to({scaleX:1.8164,x:291.7},0).wait(1).to({scaleX:1.8478,x:291.9},0).wait(1).to({scaleX:1.8792,x:292.1},0).wait(1).to({scaleX:1.9106,x:292.3},0).wait(1).to({scaleX:1.9419,x:292.5},0).wait(1).to({scaleX:1.9733,x:292.7},0).wait(1).to({scaleX:2.0047,x:292.85},0).wait(1).to({scaleX:2.0361,x:293.1},0).wait(1).to({scaleX:2.0675,x:293.3},0).wait(1).to({scaleX:2.0989,x:293.45},0).wait(1).to({scaleX:2.1303,x:293.65},0).wait(1).to({scaleX:2.1617,x:293.85},0).wait(1).to({scaleX:2.1931,x:294.05},0).wait(1).to({scaleX:2.2245,x:294.25},0).wait(1).to({scaleX:2.2559,x:294.45},0).wait(1).to({scaleX:2.2873,x:294.6},0).wait(1).to({scaleX:2.3187,x:294.8},0).wait(1).to({scaleX:2.3501,x:295.05},0).wait(1).to({scaleX:2.3815,x:295.25},0).wait(1).to({scaleX:2.4129,x:295.4},0).wait(1).to({scaleX:2.4443,x:295.6},0).wait(1).to({scaleX:2.4757,x:295.85},0).wait(1));

	// PlayerBody_mc
	this.instance_2 = new lib.PlayerBody_mc();
	this.instance_2.setTransform(236.15,122.45,1,1,0,0,0,91.7,91.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({regX:99.7,regY:98,scaleX:1.0023,scaleY:0.9974,x:244.15,y:128.7},0).wait(1).to({scaleX:1.0047,scaleY:0.9948},0).wait(1).to({scaleX:1.007,scaleY:0.9921,x:244.2},0).wait(1).to({scaleX:1.0093,scaleY:0.9895,y:128.65},0).wait(1).to({scaleX:1.0117,scaleY:0.9869},0).wait(1).to({scaleX:1.014,scaleY:0.9843,x:244.25,y:128.6},0).wait(1).to({scaleX:1.0163,scaleY:0.9816,x:244.3},0).wait(1).to({scaleX:1.0187,scaleY:0.979,x:244.25},0).wait(1).to({scaleX:1.021,scaleY:0.9764,x:244.3},0).wait(1).to({scaleX:1.0233,scaleY:0.9738},0).wait(1).to({scaleX:1.0257,scaleY:0.9712,y:128.5},0).wait(1).to({scaleX:1.028,scaleY:0.9685,x:244.35},0).wait(1).to({scaleX:1.0303,scaleY:0.9659},0).wait(1).to({scaleX:1.0326,scaleY:0.9633,x:244.4},0).wait(1).to({scaleX:1.035,scaleY:0.9607},0).wait(1).to({scaleX:1.0373,scaleY:0.958,y:128.45},0).wait(1).to({scaleX:1.0396,scaleY:0.9554,x:244.45},0).wait(1).to({scaleX:1.042,scaleY:0.9528,x:244.5,y:128.4},0).wait(1).to({scaleX:1.0443,scaleY:0.9502,x:244.45},0).wait(1).to({scaleX:1.0466,scaleY:0.9476,x:244.5},0).wait(1).to({scaleX:1.049,scaleY:0.9449,x:244.55,y:128.35},0).wait(1).to({scaleX:1.0513,scaleY:0.9423,x:244.5},0).wait(1).to({scaleX:1.0536,scaleY:0.9397,x:244.55},0).wait(1).to({scaleX:1.056,scaleY:0.9371,x:244.6},0).wait(1).to({scaleX:1.0583,scaleY:0.9345},0).wait(1).to({scaleX:1.0606,scaleY:0.9318,y:128.3},0).wait(1).to({scaleX:1.063,scaleY:0.9292,x:244.65,y:128.25},0).wait(1).to({scaleX:1.0653,scaleY:0.9266},0).wait(1).to({scaleX:1.0676,scaleY:0.924},0).wait(1).to({scaleX:1.07,scaleY:0.9213},0).wait(1).to({scaleX:1.0723,scaleY:0.9187,x:244.7},0).wait(1).to({scaleX:1.0746,scaleY:0.9161,x:244.75,y:128.2},0).wait(1).to({scaleX:1.077,scaleY:0.9135,x:244.7,y:128.15},0).wait(1).to({scaleX:1.0793,scaleY:0.9109,x:244.75},0).wait(1).to({scaleX:1.0816,scaleY:0.9082,x:244.8},0).wait(1).to({scaleX:1.0839,scaleY:0.9056},0).wait(1).to({scaleX:1.0863,scaleY:0.903,y:128.1},0).wait(1).to({scaleX:1.0886,scaleY:0.9004,x:244.85},0).wait(1).to({scaleX:1.0909,scaleY:0.8977},0).wait(1).to({scaleX:1.0933,scaleY:0.8951,y:128.05},0).wait(1).to({scaleX:1.0956,scaleY:0.8925,x:244.9},0).wait(1).to({scaleX:1.0979,scaleY:0.8899,y:128},0).wait(1).to({scaleX:1.1003,scaleY:0.8873,x:244.95},0).wait(1).to({scaleX:1.1026,scaleY:0.8846},0).wait(1).to({scaleX:1.1049,scaleY:0.882},0).wait(1).to({scaleX:1.1073,scaleY:0.8794,x:245},0).wait(1).to({scaleX:1.1096,scaleY:0.8768,y:127.95},0).wait(1));

	// PlayerLimb_mc
	this.instance_3 = new lib.PlayerLimb_mc();
	this.instance_3.setTransform(340.05,-3.1,1,1,0,-29.9992,150.0008,109,-3.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1).to({regX:110.5,regY:-3.8,skewX:-28.7226,skewY:151.2774,y:-0.8},0).wait(1).to({skewX:-27.446,skewY:152.554,x:341.7,y:1.3},0).wait(1).to({skewX:-26.1694,skewY:153.8306,x:343.3,y:3.4},0).wait(1).to({skewX:-24.8928,skewY:155.1072,x:344.9,y:5.4},0).wait(1).to({skewX:-23.6163,skewY:156.3837,x:346.55,y:7.45},0).wait(1).to({skewX:-22.3397,skewY:157.6603,x:348.15,y:9.6},0).wait(1).to({skewX:-21.0631,skewY:158.9369,x:349.8,y:11.6},0).wait(1).to({skewX:-19.7865,skewY:160.2135,x:351.4,y:13.7},0).wait(1).to({skewX:-18.5099,skewY:161.4901,x:353,y:15.8},0).wait(1).to({skewX:-17.2333,skewY:162.7667,x:354.6,y:17.85},0).wait(1).to({skewX:-15.9567,skewY:164.0433,x:356.25,y:19.95},0).wait(1).to({skewX:-14.6801,skewY:165.3199,x:357.9,y:22},0).wait(1).to({skewX:-13.4035,skewY:166.5965,x:359.5,y:24},0).wait(1).to({skewX:-12.1269,skewY:167.8731,x:361.1,y:26.1},0).wait(1).to({skewX:-10.8504,skewY:169.1496,x:362.8,y:28.15},0).wait(1).to({skewX:-9.5738,skewY:170.4262,x:364.4,y:30.25},0).wait(1).to({skewX:-8.2972,skewY:171.7028,x:366,y:32.35},0).wait(1).to({skewX:-7.0206,skewY:172.9794,x:367.7,y:34.4},0).wait(1).to({skewX:-5.744,skewY:174.256,x:369.25,y:36.45},0).wait(1).to({skewX:-4.4674,skewY:175.5326,x:370.95,y:38.5},0).wait(1).to({skewX:-3.1908,skewY:176.8092,x:372.55,y:40.6},0).wait(1).to({skewX:-1.9142,skewY:178.0858,x:374.15,y:42.7},0).wait(1).to({skewX:-0.6376,skewY:179.3624,x:375.8,y:44.8},0).wait(1).to({skewX:0.6389,skewY:180.6389,x:377.45,y:46.8},0).wait(1).to({skewX:1.9155,skewY:181.9155,x:379.1,y:48.9},0).wait(1).to({skewX:3.1921,skewY:183.1921,x:380.7,y:51},0).wait(1).to({skewX:4.4687,skewY:184.4687,x:382.4,y:53.05},0).wait(1).to({skewX:5.7453,skewY:185.7453,x:384,y:55.15},0).wait(1).to({skewX:7.0219,skewY:187.0219,x:385.65,y:57.25},0).wait(1).to({skewX:8.2985,skewY:188.2985,x:387.25,y:59.3},0).wait(1).to({skewX:9.5751,skewY:189.5751,x:388.95,y:61.35},0).wait(1).to({skewX:10.8517,skewY:190.8517,x:390.55,y:63.45},0).wait(1).to({skewX:12.1282,skewY:192.1282,x:392.2,y:65.55},0).wait(1).to({skewX:13.4048,skewY:193.4048,x:393.85,y:67.6},0).wait(1).to({skewX:14.6814,skewY:194.6814,x:395.45,y:69.65},0).wait(1).to({skewX:15.958,skewY:195.958,x:397.1,y:71.75},0).wait(1).to({skewX:17.2346,skewY:197.2346,x:398.8,y:73.8},0).wait(1).to({skewX:18.5112,skewY:198.5112,x:400.4,y:75.9},0).wait(1).to({skewX:19.7878,skewY:199.7878,x:402.1,y:78},0).wait(1).to({skewX:21.0644,skewY:201.0644,x:403.7,y:80.1},0).wait(1).to({skewX:22.341,skewY:202.341,x:405.35,y:82.2},0).wait(1).to({skewX:23.6176,skewY:203.6176,x:406.95,y:84.25},0).wait(1).to({skewX:24.8941,skewY:204.8941,x:408.6,y:86.35},0).wait(1).to({skewX:26.1707,skewY:206.1707,x:410.35,y:88.4},0).wait(1).to({skewX:27.4473,skewY:207.4473,x:411.95,y:90.5},0).wait(1).to({skewX:28.7239,skewY:208.7239,x:413.6,y:92.6},0).wait(1).to({skewX:30.0005,skewY:210.0005,x:415.2,y:94.65},0).wait(1));

	// PlayerLimb_mc
	this.instance_4 = new lib.PlayerLimb_mc();
	this.instance_4.setTransform(141.1,5.4,0.8769,0.8769,29.9973,0,0,109.6,-3.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1).to({regX:110.5,regY:-3.8,rotation:28.5515,x:140.85,y:7.7},0).wait(1).to({rotation:27.1052,x:139.95,y:9.7},0).wait(1).to({rotation:25.6588,x:139.05,y:11.7},0).wait(1).to({rotation:24.2124,x:138.05,y:13.65},0).wait(1).to({rotation:22.7661,x:137.2,y:15.7},0).wait(1).to({rotation:21.3197,x:136.2,y:17.65},0).wait(1).to({rotation:19.8733,x:135.35,y:19.6},0).wait(1).to({rotation:18.427,x:134.4,y:21.65},0).wait(1).to({rotation:16.9806,x:133.4,y:23.6},0).wait(1).to({rotation:15.5342,x:132.55,y:25.55},0).wait(1).to({rotation:14.0879,x:131.6,y:27.5},0).wait(1).to({rotation:12.6415,x:130.7,y:29.5},0).wait(1).to({rotation:11.1951,x:129.75,y:31.5},0).wait(1).to({rotation:9.7488,x:128.8,y:33.45},0).wait(1).to({rotation:8.3024,x:127.9,y:35.45},0).wait(1).to({rotation:6.856,x:126.95,y:37.4},0).wait(1).to({rotation:5.4097,x:126,y:39.45},0).wait(1).to({rotation:3.9633,x:125.1,y:41.4},0).wait(1).to({rotation:2.5169,x:124.15,y:43.35},0).wait(1).to({rotation:1.0706,x:123.2,y:45.35},0).wait(1).to({rotation:-0.3758,x:122.3,y:47.3},0).wait(1).to({rotation:-1.8222,x:121.35,y:49.3},0).wait(1).to({rotation:-3.2685,x:120.4,y:51.3},0).wait(1).to({rotation:-4.7149,x:119.45,y:53.3},0).wait(1).to({rotation:-6.1612,x:118.55,y:55.3},0).wait(1).to({rotation:-7.6076,x:117.6,y:57.25},0).wait(1).to({rotation:-9.054,x:116.7,y:59.25},0).wait(1).to({rotation:-10.5003,x:115.7,y:61.2},0).wait(1).to({rotation:-11.9467,x:114.75,y:63.25},0).wait(1).to({rotation:-13.3931,x:113.85,y:65.2},0).wait(1).to({rotation:-14.8394,x:112.9,y:67.2},0).wait(1).to({rotation:-16.2858,x:111.95,y:69.2},0).wait(1).to({rotation:-17.7322,x:111.05,y:71.2},0).wait(1).to({rotation:-19.1785,x:110.05,y:73.1},0).wait(1).to({rotation:-20.6249,x:109.15,y:75.1},0).wait(1).to({rotation:-22.0713,x:108.2,y:77.1},0).wait(1).to({rotation:-23.5176,x:107.25,y:79.1},0).wait(1).to({rotation:-24.964,x:106.3,y:81.1},0).wait(1).to({rotation:-26.4104,x:105.35,y:83.05},0).wait(1).to({rotation:-27.8567,x:104.4,y:85},0).wait(1).to({rotation:-29.3031,x:103.45,y:87.05},0).wait(1).to({rotation:-30.7495,x:102.5,y:89.05},0).wait(1).to({rotation:-32.1958,x:101.55,y:91},0).wait(1).to({rotation:-33.6422,x:100.6,y:93},0).wait(1).to({rotation:-35.0886,x:99.7,y:94.95},0).wait(1).to({rotation:-36.5349,x:98.7,y:96.95},0).wait(1).to({rotation:-37.9813,x:97.8,y:98.9},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(31.3,-75.9,461.8,285.9);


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
	this.instance.setTransform(-335,-30.75);

	this.instance_1 = new lib.PlayerFlappingAnim_mc();
	this.instance_1.setTransform(-91.7,146.8,1,1,0,0,0,227.5,186.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance}]},5).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-268,-106.9,356.8,286.1);


// stage content:
(lib.lefavimegan_7959_1340827_LeFavi_SimpleGameLab_II = function(mode,startPosition,loop,reversed) {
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
		
		this.StartGame.addEventListener("click", fl_ClickToGoToAndStopAtFrame_3.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_3()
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

	// Layer_6
	this.instance = new lib.face1_1();
	this.instance.setTransform(608.45,58.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(2));

	// Layer_5
	this.instance_1 = new lib.hellsymbol_mc();
	this.instance_1.setTransform(270,516.45,1,1,0,0,0,294,174.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({_off:true},1).wait(2));

	// Layer_4
	this.instance_2 = new lib.bunspin_mc();
	this.instance_2.setTransform(384.05,1108.85,1,1,0,0,0,124.5,118.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({_off:true},1).wait(2));

	// Screen
	this.StartGame = new lib.StartGame_btn();
	this.StartGame.name = "StartGame";
	this.StartGame.setTransform(403.9,800.3,0.6053,0.6951,0,0,0,354.2,126.8);
	new cjs.ButtonHelper(this.StartGame, 0, 1, 2);

	this.instance_3 = new lib.sadguy_mc();
	this.instance_3.setTransform(390.25,586.85,1,1,0,0,0,171.6,98.5);

	this.instance_4 = new lib.CachedBmp_139();
	this.instance_4.setTransform(197.5,162.9,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.StartGame}]}).to({state:[]},1).to({state:[{t:this.instance_4},{t:this.instance_3}]},1).wait(1));

	// Layer_3
	this.instance_5 = new lib.startscreen();

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({_off:true},1).wait(2));

	// ScoreText
	this.ScoreText = new cjs.Text("0", "45px 'Arial'", "#FFFFFF");
	this.ScoreText.name = "ScoreText";
	this.ScoreText.lineHeight = 52;
	this.ScoreText.lineWidth = 121;
	this.ScoreText.parent = this;
	this.ScoreText.setTransform(578.1,5.95);

	this.text = new cjs.Text("Score", "45px 'Arial'", "#FFFFFF");
	this.text.textAlign = "center";
	this.text.lineHeight = 52;
	this.text.lineWidth = 121;
	this.text.parent = this;
	this.text.setTransform(507.25,5.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.text},{t:this.ScoreText}]},1).wait(2));

	// Player_mc
	this.Player = new lib.Player_mc();
	this.Player.name = "Player";
	this.Player.setTransform(346.35,316.15,0.7296,0.7296,0,0,0,210.2,160.1);
	this.Player._off = true;

	this.timeline.addTween(cjs.Tween.get(this.Player).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// MovingObstacles
	this.MovingObstacles = new lib.MovingObstacles_mc();
	this.MovingObstacles.name = "MovingObstacles";
	this.MovingObstacles.setTransform(954.4,653.05,1,1,0,0,0,112,649.2);
	this.MovingObstacles._off = true;

	this.timeline.addTween(cjs.Tween.get(this.MovingObstacles).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// flames
	this.instance_6 = new lib.flames_mc();
	this.instance_6.setTransform(383.5,640,1,1,0,0,0,384,640);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1).to({_off:false},0).wait(2));

	// Layer_1
	this.instance_7 = new lib.bg();
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1).to({_off:false},0).wait(2));

	// Background
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFF99").s().p("Eg//BqKMAAAjUUMB//AAAMAAADUUg");
	this.shape.setTransform(390.35,665);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1).to({_off:false},0).wait(2));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(360,110.5,721.5999999999999,2268.5);
// library properties:
lib.properties = {
	id: '6DA3A6F03FFD7D4EA3134577253921BF',
	width: 768,
	height: 1280,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/lefavimegan_7959_1340827_LeFavi_SimpleGameLab_II_atlas_1.png?1797430827491", id:"lefavimegan_7959_1340827_LeFavi_SimpleGameLab_II_atlas_1"},
		{src:"images/lefavimegan_7959_1340827_LeFavi_SimpleGameLab_II_atlas_2.png?1797430827491", id:"lefavimegan_7959_1340827_LeFavi_SimpleGameLab_II_atlas_2"}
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
an.compositions['6DA3A6F03FFD7D4EA3134577253921BF'] = {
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