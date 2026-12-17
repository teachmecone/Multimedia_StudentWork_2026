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



(lib.wnobjectgame = function() {
	this.initialize(img.wnobjectgame);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,3035,2150);// helper functions:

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


(lib.Pedal_mc = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("AhdFqQgBgDABgDQgGAAgJgFIlOi7QgYgPgDgLQgDgKACgLIADgiIAFgkIAAgDQgNgIgLgKIgGgDQgFgBgIgJIgDAAQgIAAgEgKQgCgFACgJQAAgYgBgwQAAgMABgDQADgFAGgBIAGAAICBg4QCchFBzguQAZgLAJAKQAGAFAHAMQAKAHAUgKQB3g4CIgxQAOgDAGADIACACQADgBADABQADACAEAHQAIALAKAGIB0BkIAMAMQAIABALAMQAJAIAdAWIAmAdIAEACIAFAEQAKAJAAAHQgCAKgJABIgDAHQgLAbgGAmIgJBEQgEAZgIAJQgFAFgQAJIiQBJQhAAhgfASIhpBKQg8AqhsA5QgKAGgGAAIgDABQgIAAgDgIg");
	this.shape.setTransform(50.7011,69.7799);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Pedal_mc, new cjs.Rectangle(-1.5,32.8,104.4,74), null);


(lib.Microphone_mc = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("ACdEmQgogMgTgMIgbgPQgPgJgZgIIgogPIgIgFQgHADgOAAIgggBQgHAAgFgDIgJgFIgIgGIAAgCIgHgKIgEgOIgBgIIABgQIAEgHIgCgBIgkgLQgQgGgQgJIgygeIgCgBQgegPgJgHQgTgOgFgWQgCgLAEgXQAMgwARgbQAVgmAlgRQAJgFAIAAQAHgBATAHIAnAPQAhAMAMAHIAZASQgFgfAFg8QAFg/gDgcQgBgKABgFIABgCIgCgCQgHgMAHgGQADgCAHAAIAugDQAOgCAIAEIAJAEQAGAAADACQAEACAAAFQAAAGgDAEIAJAMQACgDgCgJQgBgHABgEQACgHAPgCQAYgCALABQALAAAEAEIAEAJQARA/gOArQgEALgDAFQgIAGgRAAQAHAPgFAYQgGApgcBAIAAABIAQAOQAOAQALAUQAFAMADADQAGAIAMAEQAOAIAyAUQAnAQAWAPQAQAMAIAMQANAVgEAtQAAAVgFAMQgFAKgRAPQgcAZgRAEQgHACgIAAQgUAAgcgJgAAsiyIABAlIgBAMIgEAKQgEAKgBAKIgEAWIABANIACAGIABASIADgDIAEgKQADgBAAgEIAEgGIAIgRIACgBQAAgCADgFIAEgIIAGgUQACgIgCgPQgBgRABgGQABgEgBgDIgEgDIgEgKQgJgHgCgFQgGABgEgEIgCAAg");
	this.shape.setTransform(29.2874,38.359);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Microphone_mc, new cjs.Rectangle(0,8.1,58.6,60.6), null);


(lib.Headphones_mc = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("Aj6HHQgxgFgpgaQhPg0gZhnQgShDAPg5QAOg8AqgkIgBg/QAAgQgBgDIgLgTQgMgVADgUQACgXASgNQANgJATgDQADgdAGgZQAkiBCEhRQBTg1BOAEQAiABAzAPQA4ASAhAVIANAJQANAIAHAJQAEAEADAFIApAvQAtA8AJAeQADAKACATIAFADQALgBAKAFQANAGAGAMQAGALgDAOQgCAPgJAJIgGAEIABAGQAJAjADASIADAPQAWAIAXARQBHA2ABBNQAAAQgEAhQgDAlgCAHQgKAsgsAmQg2Aug3gBQglgCg0gdQgfgQgVgTQgagagFgcIgCgXQgMgbgEgOQgGgOAAggQAAgYAEgTQALgdAdgbIA1gtIAWgXIgHgaQgGgBgFgCQgQgHgFgVQgCgUAPgNIgUg8QgLgdgEgGQgIgOgTgTIgHgHIgIgCIgXgGQgOgEgOgDIgQAAIgwgHIgOgEQgIgEgDgGQgcAFgiAMIgFACIgMAHQg3AlgdAmQgHAIgGAJQgOAngGAwIgBAIQAMAEAHAMQAHANAAAOQACARgDAIQgGAPgRAFQADANAGASQASACATAEQA2AQAsAwQA1A6AHBFQAFA2gYA3QgXAzgqAoQgZAZgWALQgjASgqAAIgOAAg");
	this.shape.setTransform(48.9914,45.5141);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Headphones_mc, new cjs.Rectangle(3.5,0,91,91.1), null);


(lib.Guitar_mc = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("AhoNVQgcgLgggSQgfgRgTgNQgagSgRgUQglgsgFg/QgEg9Aag3QAJgUAfgyQAcgrALgdIAFgMIgBgIQgLg9gIhGQgGgsAEgVQAFgYAPgUQAPgUAVgLQAVgMAYgCQAZgCAXAHQAXAHATARQAKAJAJALQACgEADgCIAEgRQAIgZAKg9QAZiaAOhlQAGi7AehxIAFguIAAgBQgDgEgGgHIgIgLQgPgWAVgtIBMiqQAHgQAGgHQAIgMALgFQAOgFAPAHQAPAIAHAOQAMAYgLAjIgGASQgEALgBAHQgBAHABAKIACAQQAAAbgTAqQgXAygEATIgDAYQgBARgBAHQgFAdgSAMIgJAHIgEADQgUCmgOBjIgBBAQgEDJgPBiIAJAJQAVAZgMA1QgCAMADADQAEAFAIAAQAaABARgUQAGgHAGgNIALgVQAIgNANgHQAOgHAOABQAOABAMAJQALAJAGANQALAUgBAjQgCA7geAyIgWAkQgOAVgEARQgLAmAWA8QASAzAEAOQAIAjgCAtQgDBQggAnQgTAYgjATQhBAjhLAEIgUABQhAAAg6gZg");
	this.shape.setTransform(49.471,62.602);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Guitar_mc, new cjs.Rectangle(19.5,-25.1,60,175.5), null);


(lib.AudIo_mc = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("ApbFEQg4gEgUgZQgMgQgFgnIgajPIAAgGIgFgDIAAgqQAvh+BdhiQATgUAPgHQAQgHAlABQCMAFCSgNQBkgJDGgZQCvgSB6APQA7AIAdATQARAKARASIAdAiQBIBaBUBNQANAMAGAIQAFADAEAHQAHAOACATQAIBwgPBeQgGAngSALQgLAGgQAAQgKAAgSgDQhAgLhDAKQgVADgoAKQgqAJgTADQgqAGhUAAIiPAAQhRAAg9ADIkhAbQhsAKhVAAQg0AAgsgEg");
	this.shape.setTransform(72.7641,32.7801);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.AudIo_mc, new cjs.Rectangle(0,0,145.6,65.6), null);


(lib.Accordion_mc = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("ACMDVQgIgHACgUQgZAIgqAAQgmAAg6gEIhhgHQgLgBgGAEIgKAKQgHAFgJgBQgJAAgHgGQgNgKgDgUQAAgIACgaIAEg5QAAgLgBgDIgHgNQgJgTAKgbQAGgPAAgGQABgHgDgTQgOhCAMhCQAEgSAIgHQAGgEANgCQAhgHAVABQAKABAeAHQA1ALBCAAQAnAABTgFQANgBAFAFQADADADAPQABAHAGAMQAHANACAFQAEAMgCAdQgEAggCAIQgFAWAAAJIABANIgCAPQAAAGACAiQABAYgKAOQAKAngEApQgEAtgbAOQgHADgGAAQgHAAgEgEg");
	this.shape.setTransform(16.1952,29.7692);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Accordion_mc, new cjs.Rectangle(-4.6,8.1,41.6,43.4), null);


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
	this.text = new cjs.Text("Click anywhere to start learning about music equipment", "75px 'Arial'", "#FFFFFF");
	this.text.textAlign = "center";
	this.text.lineHeight = 86;
	this.text.lineWidth = 1074;
	this.text.parent = this;
	this.text.setTransform(969.3,568.4);

	this.text_1 = new cjs.Text("FIND THE ITEMS", "96px 'Impact'", "#FFFFFF");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 119;
	this.text_1.lineWidth = 1019;
	this.text_1.parent = this;
	this.text_1.setTransform(972.65,314.6);
	this.text_1.shadow = new cjs.Shadow("rgba(0,0,0,1)",3,3,4);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#666666").s().p("EBmbBUoMAAAg77MjIvAAAMAAAA77Mgz+AAAMAAAipPMEslAAAMAAACpPg");
	this.shape.setTransform(961.925,541.575);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.text_1},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-3,-3,1937,1110);


(lib.Pumpkin_btn = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("ADBIUQgugRgfgjQgkAegtARQgsAQgvgBQgaAAgpgHQg2gKgOgBQgXgDgogCQgtgCgTgCQhcgJhLgsQhSgwgkhMQgnAIgSgKQgHgDgEgGQgPABgZgIQhAgSgngRQg3gYglggQgugogXg2QgKgWgCgTQgCgRAGgZIAJgqQAGgZgHgRQgCgJgPgXQgig0gHg/QgGhBAXg5QAMgfATgFQAKgDANAEQAHACAPAIQAVAJAnAMQAqANASAIQAZAKAoAZIACABIACgEQAJgJAagKQAogNAUgFQAigJAbAAQAWAAAFgBQANgEAMgOIATgaQAYgkAwgjQAcgVA6glQAZgSAPACQAQABATAWQAeAkAYA2QAOAgAXBEIASA0QAPApAKAPIAFAJQAighA1g+QBOhUBihAQBhhABugmQCmg7CDAbQBDANBUAqQBlAyA7A3QBOBKAVBXQAKAqAABDQABB5gRBKQgXBphABYQAAAJgEAIQgJARgdAMIgBABQgOAKgMABIgDAAQgaAIgZADIgnAEQgWADgPAFQgPAGgVAOIgjAXQgtAahBAGQgpADhMgFQgWAqgnAdQgoAcgvAHQgNACgNAAQgiAAgigNg");
	this.shape.setTransform(103.5062,54.4768);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,207,109);


(lib.nextBtn_btn = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("Got it", "56px 'Arial'");
	this.text.textAlign = "center";
	this.text.lineHeight = 65;
	this.text.lineWidth = 157;
	this.text.parent = this;
	this.text.setTransform(127.5,2);
	this.text.shadow = new cjs.Shadow("rgba(0,51,0,1)",3,3,4);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AT5k8MgnxAAAIAAJ5MAnxAAAg");
	this.shape.setTransform(127.325,35.175);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#006600").s().p("Az4E9IAAp5MAnxAAAIAAJ5g");
	this.shape_1.setTransform(127.325,35.175);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-4,-3,270,81);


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
	this.text = new cjs.Text("CONGRATS", "96px 'Impact'", "#FFFFFF");
	this.text.textAlign = "center";
	this.text.lineHeight = 119;
	this.text.lineWidth = 626;
	this.text.parent = this;
	this.text.setTransform(975.6,313.2);
	this.text.shadow = new cjs.Shadow("rgba(0,0,0,1)",3,3,4);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#666666").s().p("EiW5BUUMAAAionMEtzAAAMAAACong");
	this.shape.setTransform(965.825,539.625);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-3,-3,1945,1093);


(lib.infoPopup = function(mode,startPosition,loop,reversed) {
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
	this.nextBtn = new lib.nextBtn_btn();
	this.nextBtn.name = "nextBtn";
	this.nextBtn.setTransform(585.35,382.7);
	new cjs.ButtonHelper(this.nextBtn, 0, 1, 1);

	this.factText = new cjs.Text("", "50px 'Arial'");
	this.factText.name = "factText";
	this.factText.textAlign = "center";
	this.factText.lineHeight = 58;
	this.factText.lineWidth = 837;
	this.factText.parent = this;
	this.factText.setTransform(420.55,2.55);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AZveNMhbPAAAMAAAg8ZMCDBAAAMAAAA8Z");
	this.shape.setTransform(419.725,193.275);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CCCCCC").s().p("AZveNMhbPAAAMAAAg8ZMCDBAAAMAAAA8Zg");
	this.shape_1.setTransform(419.725,193.275);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.factText},{t:this.nextBtn}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.infoPopup, new cjs.Rectangle(-0.5,-1,841.6,461.7), null);


(lib.Pedal_btn = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Pedal_mc();
	this.instance.setTransform(47.6,58.5,1,1,0,0,0,47.6,58.5);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1.5,0,104.4,106.8);


(lib.Microphone_btn = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Microphone_mc();
	this.instance.setTransform(28.9,43.8,1,1,0,0,0,28.9,43.8);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,58.6,68.7);


(lib.Headphones_btn = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Headphones_mc();
	this.instance.setTransform(44.4,42.1,1,1,0,0,0,44.4,42.1);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,94.5,91.1);


(lib.Guitar_btn = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Guitar_mc();
	this.instance.setTransform(56.6,35.6,1,1,0,0,0,56.6,35.6);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,-25.1,79.5,175.5);


(lib.Audio_btn = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.AudIo_mc();
	this.instance.setTransform(72.8,32.8,1,1,0,0,0,72.8,32.8);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,145.6,65.6);


(lib.Accordion_btn = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Accordion_mc();
	this.instance.setTransform(13.8,26.2,1,1,0,0,0,13.8,26.2);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-4.6,0,41.6,51.5);


// stage content:
(lib.barnettaaron_LATE_728_1366923_barnett_elearning = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0,1,2,3,4,5,6,7];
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
		window.isPaused = false;
		window.isPumpkin = false;
		
		this.infoPopup.visible = false;
		this.TimerTest.text = "FOUND: 0 / 6";
		
		
		this.pumpkin_btn.addEventListener("click", clickPumpkin.bind(this));
		function clickPumpkin()
		{
			if (!window.isPaused)
			{
				window.isPaused = true;
				window.isPumpkin = true;
				this.infoPopup.factText.text = "A 20-lb cat. An essential part of the creative process.";
				this.infoPopup.visible = true;
			}
		}
		
		
		this.item01.addEventListener("click", clickItem01.bind(this));
		function clickItem01()
		{
			if (!window.isPaused)
			{
				window.isPaused = true;
				window.isPumpkin = false;
				this.TimerTest.text = "FOUND: 1 / 6";
				this.infoPopup.factText.text = "Fender Telecaster: First debuting in the 1950s, this guitar is versatile among many genres, from country to rock.";
				this.infoPopup.visible = true;
			}
		}
		
		this.infoPopup.nextBtn.addEventListener("click", closePopup01.bind(this));
		function closePopup01()
		{
			this.infoPopup.visible = false;
			window.isPaused = false;
		
			if (!window.isPumpkin)
			{
				this.gotoAndStop(2);
			}
			window.isPumpkin = false;
		}
	}
	this.frame_2 = function() {
		this.item02.addEventListener("click", clickItem02.bind(this));
		function clickItem02()
		{
			if (!window.isPaused)
			{
				window.isPaused = true;
				window.isPumpkin = false;
				this.TimerTest.text = "FOUND: 2 / 6";
				this.infoPopup.factText.text = "BOSS DS-1 Distortion: Debuted in the 1970s. This piece is mainly used in heavier music, like metal and grunge, due to the way it disorts the sound of the guitar.";
				this.infoPopup.visible = true;
			}
		}
		
		this.infoPopup.nextBtn.removeAllEventListeners("click");
		this.infoPopup.nextBtn.addEventListener("click", closePopup02.bind(this));
		function closePopup02()
		{
			this.infoPopup.visible = false;
			window.isPaused = false;
			
			if (!window.isPumpkin)
			{
				this.gotoAndStop(3);
			}
			window.isPumpkin = false;
		}
	}
	this.frame_3 = function() {
		this.item03.addEventListener("click", clickItem03.bind(this));
		function clickItem03()
		{
			if (!window.isPaused)
			{
				window.isPaused = true;
				window.isPumpkin = false;
				this.TimerTest.text = "FOUND: 3/ 6";
				this.infoPopup.factText.text = "Hohner Accordion: No electrictiy involved in playing this instrument. A full-sized accordion can weigh up to 30-lbs .";
				this.infoPopup.visible = true;
			}
		}
		
		this.infoPopup.nextBtn.removeAllEventListeners("click");
		this.infoPopup.nextBtn.addEventListener("click", closePopup03.bind(this));
		function closePopup03()
		{
			this.infoPopup.visible = false;
			window.isPaused = false;
			
			if (!window.isPumpkin)
			{
				this.gotoAndStop(4);
			}
			window.isPumpkin = false;
		}
	}
	this.frame_4 = function() {
		this.item04.addEventListener("click", clickItem04.bind(this));
		function clickItem04()
		{
			if (!window.isPaused)
			{
				window.isPaused = true;
				window.isPumpkin = false;
				this.TimerTest.text = "FOUND: 4 / 6";
				this.infoPopup.factText.text = "Shure SM7B Microphone: Dynamic microphone known for it's smooth background noise rejection. Famously used by Michael Jackson.";
				this.infoPopup.visible = true;
			}
		}
		
		this.infoPopup.nextBtn.removeAllEventListeners("click");
		this.infoPopup.nextBtn.addEventListener("click", closePopup04.bind(this));
		function closePopup04()
		{
			this.infoPopup.visible = false;
			window.isPaused = false;
			
			if (!window.isPumpkin)
			{
				this.gotoAndStop(5);
			}
			window.isPumpkin = false;
		}
	}
	this.frame_5 = function() {
		this.item05.addEventListener("click", clickItem05.bind(this));
		function clickItem05()
		{
			if (!window.isPaused)
			{
				window.isPaused = true;
				window.isPumpkin = false;
				this.TimerTest.text = "FOUND: 5 / 6";
				this.infoPopup.factText.text = "Sony MDR-7506 Headphones: Great headphones for a small home studio, blocks headphone bleed out of microphones and allows for hearing cue mixes clearly.";
				this.infoPopup.visible = true;
			}
		}
		
		this.infoPopup.nextBtn.removeAllEventListeners("click");
		this.infoPopup.nextBtn.addEventListener("click", closePopup05.bind(this));
		function closePopup05()
		{
			this.infoPopup.visible = false;
			window.isPaused = false;
			
			if (!window.isPumpkin)
			{
				this.gotoAndStop(6);
			}
			window.isPumpkin = false;
		}
	}
	this.frame_6 = function() {
		this.item06.addEventListener("click", clickItem06.bind(this));
		function clickItem06()
		{
			if (!window.isPaused)
			{
				window.isPaused = true;
				window.isPumpkin = false;
				this.TimerTest.text = "FOUND: 6 / 6";
				this.infoPopup.factText.text = "Focusrite Scarlett Interface: Allows recording from two sources at once (such as a guitar and microphone). Can connect to phones, tablets, and computers.";
				this.infoPopup.visible = true;
			}
		}
		
		this.infoPopup.nextBtn.removeAllEventListeners("click");
		this.infoPopup.nextBtn.addEventListener("click", closePopup06.bind(this));
		function closePopup06()
		{
			this.infoPopup.visible = false;
			window.isPaused = false;
			
			if (!window.isPumpkin)
			{
				this.gotoAndStop(7);
			}
			window.isPumpkin = false;
		}
	}
	this.frame_7 = function() {
		this.FinishText.text = "ALL 6 STUDIO ITEMS FOUND!";
		
		this.Finish.addEventListener("click", fl_ClickToGoToAndPlayFromFrame.bind(this));
		function fl_ClickToGoToAndPlayFromFrame()
		{
			window.location.reload(true);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1).call(this.frame_1).wait(1).call(this.frame_2).wait(1).call(this.frame_3).wait(1).call(this.frame_4).wait(1).call(this.frame_5).wait(1).call(this.frame_6).wait(1).call(this.frame_7).wait(1));

	// popup
	this.infoPopup = new lib.infoPopup();
	this.infoPopup.name = "infoPopup";
	this.infoPopup.setTransform(1273.4,510.45,1,1,0,0,0,420.5,225);
	this.infoPopup._off = true;

	this.timeline.addTween(cjs.Tween.get(this.infoPopup).wait(1).to({_off:false},0).to({_off:true},6).wait(1));

	// secret
	this.pumpkin_btn = new lib.Pumpkin_btn();
	this.pumpkin_btn.name = "pumpkin_btn";
	this.pumpkin_btn.setTransform(1446.4,567.1,1,1,0,0,0,103.5,54.5);
	this.pumpkin_btn._off = true;
	new cjs.ButtonHelper(this.pumpkin_btn, 0, 1, 2, false, new lib.Pumpkin_btn(), 3);

	this.timeline.addTween(cjs.Tween.get(this.pumpkin_btn).wait(1).to({_off:false},0).to({_off:true},6).wait(1));

	// ItemGraphics
	this.instance = new lib.Guitar_mc();
	this.instance.setTransform(307.15,442.2,3.0168,3.0168,0,0,0,56.6,35.6);

	this.instance_1 = new lib.Pedal_mc();
	this.instance_1.setTransform(313.9,500.35,2.8291,2.8291,0,0,0,47.6,58.6);

	this.instance_2 = new lib.Accordion_mc();
	this.instance_2.setTransform(314.4,482.75,5.8781,5.8781,0,0,0,14.1,26.6);

	this.instance_3 = new lib.Microphone_mc();
	this.instance_3.setTransform(341.45,552.9,5.4852,5.4852,0,0,0,29.2,43.8);

	this.instance_4 = new lib.Headphones_mc();
	this.instance_4.setTransform(151.3,329.85,3.9157,3.9157);

	this.instance_5 = new lib.AudIo_mc();
	this.instance_5.setTransform(314.8,499.2,3.0282,3.0282,0,0,0,72.8,33);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

	// ItemButtons
	this.item01 = new lib.Guitar_btn();
	this.item01.name = "item01";
	this.item01.setTransform(1733,406.2,3.9484,3.6674,0,0,0,56.6,35.7);
	new cjs.ButtonHelper(this.item01, 0, 1, 2, false, new lib.Guitar_btn(), 3);

	this.item02 = new lib.Pedal_btn();
	this.item02.name = "item02";
	this.item02.setTransform(1141.6,744.25,1.5222,1.5222,0,0,0,47.7,58.6);
	new cjs.ButtonHelper(this.item02, 0, 1, 2, false, new lib.Pedal_btn(), 3);

	this.item03 = new lib.Accordion_btn();
	this.item03.name = "item03";
	this.item03.setTransform(848.05,656.8,6.2622,6.2622,0,0,0,13.8,26.3);
	new cjs.ButtonHelper(this.item03, 0, 1, 2, false, new lib.Accordion_btn(), 3);

	this.item04 = new lib.Microphone_btn();
	this.item04.name = "item04";
	this.item04.setTransform(1034.4,186.8,3.409,3.409,0,0,0,28.9,43.8);
	new cjs.ButtonHelper(this.item04, 0, 1, 2, false, new lib.Microphone_btn(), 3);

	this.item05 = new lib.Headphones_btn();
	this.item05.name = "item05";
	this.item05.setTransform(1076.2,392.9,1.7842,1.7842,0,0,0,44.5,42.2);
	new cjs.ButtonHelper(this.item05, 0, 1, 2, false, new lib.Headphones_btn(), 3);

	this.item06 = new lib.Audio_btn();
	this.item06.name = "item06";
	this.item06.setTransform(1404.95,401,1.2555,1.4726);
	new cjs.ButtonHelper(this.item06, 0, 1, 2, false, new lib.Audio_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.item01}]},1).to({state:[{t:this.item02}]},1).to({state:[{t:this.item03}]},1).to({state:[{t:this.item04}]},1).to({state:[{t:this.item05}]},1).to({state:[{t:this.item06}]},1).to({state:[]},1).wait(1));

	// UI
	this.TimerTest = new cjs.Text("FOUND: 0/6", "69px 'Arial'", "#FFFFFF");
	this.TimerTest.name = "TimerTest";
	this.TimerTest.lineHeight = 79;
	this.TimerTest.lineWidth = 593;
	this.TimerTest.parent = this;
	this.TimerTest.setTransform(18.7,812.45);

	this.text = new cjs.Text("FIND:", "96px 'Arial'", "#1D1D1D");
	this.text.lineHeight = 109;
	this.text.lineWidth = 325;
	this.text.parent = this;
	this.text.setTransform(172.1,127.45);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.text},{t:this.TimerTest}]},1).to({state:[]},6).wait(1));

	// Image
	this.instance_6 = new lib.wnobjectgame();
	this.instance_6.setTransform(626,87,0.4129,0.4129);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1).to({_off:false},0).to({_off:true},6).wait(1));

	// Start
	this.Start = new lib.StartScreen_btn();
	this.Start.name = "Start";
	this.Start.setTransform(959.95,539.55,1,1,0,0,0,961.9,541.5);
	new cjs.ButtonHelper(this.Start, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.Start).to({_off:true},1).wait(7));

	// End
	this.FinishText = new cjs.Text("YOU FINISHED IN 0 SEC", "69px 'Arial'", "#FFFFFF");
	this.FinishText.name = "FinishText";
	this.FinishText.textAlign = "center";
	this.FinishText.lineHeight = 79;
	this.FinishText.lineWidth = 1161;
	this.FinishText.parent = this;
	this.FinishText.setTransform(947.4,644.85);

	this.Finish = new lib.EndScreen_btn();
	this.Finish.name = "Finish";
	this.Finish.setTransform(956.05,541.55,1,1,0,0,0,965.8,539.6);
	new cjs.ButtonHelper(this.Finish, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.Finish},{t:this.FinishText}]},7).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(950.3,538.1,971.6000000000001,566.9);
// library properties:
lib.properties = {
	id: '428941C8EDE0004ABF5D5CDF97301E4F',
	width: 1920,
	height: 1080,
	fps: 12,
	color: "#666666",
	opacity: 1.00,
	manifest: [
		{src:"images/wnobjectgame.png?1797432441299", id:"wnobjectgame"}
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
an.compositions['428941C8EDE0004ABF5D5CDF97301E4F'] = {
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