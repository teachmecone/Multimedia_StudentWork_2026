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


(lib.PopGhostObject_btn = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f("#000000").s().p("AgpDrIgXgsQgDgLASglIAGgbQALgmAdAAQAcgHAOAiQAdAcAAAsQAAAfgLAKIgSADIgzAVIgHABQgLAAgLgIgACsCFQgdgHgRgOIgLgNIgPgcIgDgHIgGgKIgFgUIgGgoIgDhxIAGgsQAGgEAAgNQAIgRAXgHQAGgKAJAAIAGgEIAFAEIAPgHIADgEQARAHAGALIAGAKIAFAYIAAARIAGANIADAVIAgBEIAAADIAJAzIAAARQAFApgFAUIgGAKIgPAiQgRAOgRAAgAjICFIgOgRQgPgHAAgRIgCgHIAAgKIgGgHIgJgfQgJglAMgbIADgRIAJgRQAIgDAAgKQAJAAAAgLIAXgpQAJgDAAgKIAOgOIAMgRIALgYQAVgNAFgOQAMgOAUgHQAMAAAIALIAPAUQAJAigDAcIgDADIgGBLIgDADIAAAtIgJARQAAAagRAVIgDARIgRAeIgXAVQgXAUgGAAIgaAEg");
	this.shape.setTransform(47.8196,35.8704);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AiiGiIg8hIQgSALgUADIgLADIgJAHIgPAAIgXAHQgOAAgPgKIgXgRQgOgHAAgOQgGgKgDgKQgGgHgDgHQgRgbAAg6QAAhIAdhmQAOgrAJgmQgDgKAAgKIgdgRIgRgHIgogcIgDgGQgMgHAAgKIgGgHIgOgiIAAgOIAGgfIACgDQADgKAJgLQARgNAMAAIAGAAQAGgEAFgHIASgGIADAAIACgEIAmAEIAUAGIAVgoQArhBAdgYQAUgVApgNIA5gRIBUgLQBcAAAaAHQAaAHA0AbQBZA0A0BEQAsA6AUA9IAJgNIAIgHQASgOARAAIAAgDIAgAAQAUAAAMANIAFAHIAGAKIADAEQAPAbgGAbIgJAfIgDAAIgGARIgCAAIgGARIgUAVIgPARIg3ArQgGAHgFADIAFAtIAaBcQAJAvADAHIARApQAJAfgUAfQgUAbggADIg0AAQgaAHgmAtQgoAsgYAHQgaAHgugSQgxgRgXAAQgUAEglAUQgjAVgUAAQguAAgpgwgAgRgcQgdAAgLAlIgGAbQgSAlADALIAXAsQAPAKAOgDIAzgVIASgDQALgKAAgfQAAgsgdgbQgMgcgVAAIgJABgAB5lBQgJAAgGAKQgXAHgIARQAAANgGAEIgGAsIADBxIAGApIAFAUIAGAKIADAHIAPAcIALAMQARAOAdAHIAVADQARAAARgOIAPghIAGgKQAFgUgFgpIAAgRIgJg0IAAgDIgghEIgDgVIgGgNIAAgRIgFgYIgGgKQgGgLgRgHIgDAEIgPAHIgFgEgAiFlIQgFAOgVANIgLAYIgMARIgOAOQAAAKgJADIgXApQAAALgJAAQAAAKgIADIgJARIgDARQgMAcAJAlIAJAfIAGAHIAAAKIACAHQAAAQAPAHIAOARIASAAIAagEQAGAAAXgUIAXgUIARgeIADgRQARgVAAgbIAJgRIAAgtIADgDIAGhLIADgDQADgcgJgiIgPgUQgIgLgMAAQgUAHgMAOg");
	this.shape_1.setTransform(49.2378,46.575);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AgpEyIgXg6QgDgOASgwIAGgkQALgwAdAAQAcgJAOAsQAdAkAAA5QAAAogLANIgSAFIgzAaIgHACQgLAAgLgKgACsCtQgdgKgRgRIgLgSIgPgjIgDgKIgGgNIgLhPIgDiSIAGg6QAGgEAAgSQAIgWAXgJQAGgNAJAAIAGgFIAFAFIAPgJIADgFQARAJAGAOIAGANIAFAfIAAAWIAGASIADAbIAgBZIAAAEIAJBCIAAAWQAFA1gFAbIgGANIgPAsQgRASgRAAgAjICtIgOgXQgPgJAAgWIgCgJIAAgNIgGgJIgJgoQgJgwAMgjIADgWIAJgWQAIgFAAgNQAJAAAAgOIAXg1QAJgFAAgNIAOgRIAMgWIALgfQAVgSAFgSQAMgSAUgJQAMAAAIAOIAPAaQAJAtgDAjIgDAEIgGBiIgDAEIAAA6IgJAWQAAAjgRAbIgDAWIgRAoIgXAaQgXAbgGAAIgaAFg");
	this.shape_2.setTransform(47.8196,32.7079);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AiiIfIg8hdQgSAOgUAEIgLAFIgJAJIgPAAIgXAJQgOAAgPgOIgXgWQgOgJAAgSQgGgNgDgNQgGgJgDgJQgRgkAAhLQAAhdAdiFQAOg5AJgwQgDgOAAgNIgdgWIgRgJIgogkIgDgJQgMgJAAgNIgGgJIgOgsIAAgSIAGgoIACgEQADgNAJgOQARgSAMAAIAGAAQAGgEAFgJIASgJIADAAIACgEIAmAEIAUAJIAVg1QArhVAdgfQAUgaApgSIA5gWIBUgOQBcAAAaAJQAaAJA0AkQBZBDA0BYQAsBLAUBQIAJgRIAIgJQASgSARAAIAAgEIAgAAQAUAAAMARIAFAJIAGANIADAFQAPAkgGAjIgJAoIgDAAIgGAWIgCAAIgGAWIgUAbIgPAWIg3A5QgGAIgFAFIAFA6IAaB4QAJA9ADAJIARA2QAJAngUApQgUAjggAEIg0AAQgaAKgmA5QgoA6gYAJQgaAJgugXQgxgWgXAAQgUAFglAaQgjAbgUAAQguAAgpg/gAgRgkQgdAAgLAvIgGAkQgSAwADAOIAXA6QAPANAOgFIAzgaIASgFQALgNAAgoQAAg5gdgjQgMglgVAAIgJACgAB5miQgJAAgGANQgXAJgIAWQAAASgGAEIgGA6IADCSIALBQIAGANIADAKIAPAjIALARQARARAdAKIAVAEQARAAARgSIAPgrIAGgNQAFgbgFg1IAAgWIgJhDIAAgEIgghZIgDgbIgGgSIAAgWIgFgfIgGgNQgGgOgRgJIgDAFIgPAJIgFgFgAiFmrQgFASgVASIgLAfIgMAWIgOARQAAANgJAFIgXA1QAAAOgJAAQAAANgIAFIgJAWIgDAWQgMAkAJAwIAJAoIAGAJIAAANIACAJQAAAVAPAJIAOAXIASAAIAagFQAGAAAXgbIAXgZIARgoIADgWQARgbAAgkIAJgWIAAg6IADgEIAGhiIADgEQADgjgJgtIgPgaQgIgOgMAAQgUAJgMASg");
	this.shape_3.setTransform(49.2378,46.625);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_3},{t:this.shape_2}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,-13.9,98.5,121.10000000000001);


(lib.GhostPoppedAnim_mc = function(mode,startPosition,loop,reversed) {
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
		
		
		this.PoppedGhostButton.addEventListener("click", fl_ClickToGoToAndPlayFromFrame.bind(this));
		
		function fl_ClickToGoToAndPlayFromFrame()
		{
			this.play();
		}
	}
	this.frame_11 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(11).call(this.frame_11).wait(1));

	// Layer_1
	this.PoppedGhostButton = new lib.PopGhostObject_btn();
	this.PoppedGhostButton.name = "PoppedGhostButton";
	this.PoppedGhostButton.setTransform(49.2,46.6,1,1,0,0,0,49.2,46.6);
	new cjs.ButtonHelper(this.PoppedGhostButton, 0, 1, 1);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgpDrIgXgsQgDgLASglIAGgbQALgmAdAAQAcgHAOAiQAdAcAAAsQAAAfgLAKIgSADIgzAVIgHABQgLAAgLgIgACsCFQgdgHgRgOIgLgNIgPgcIgDgHIgGgKIgFgUIgGgoIgDhxIAGgsQAGgEAAgNQAIgRAXgHQAGgKAJAAIAGgEIAFAEIAPgHIADgEQARAHAGALIAGAKIAFAYIAAARIAGANIADAVIAgBEIAAADIAJAzIAAARQAFApgFAUIgGAKIgPAiQgRAOgRAAgAjICFIgOgRQgPgHAAgRIgCgHIAAgKIgGgHIgJgfQgJglAMgbIADgRIAJgRQAIgDAAgKQAJAAAAgLIAXgpQAJgDAAgKIAOgOIAMgRIALgYQAVgNAFgOQAMgOAUgHQAMAAAIALIAPAUQAJAigDAcIgDADIgGBLIgDADIAAAtIgJARQAAAagRAVIgDARIgRAeIgXAVQgXAUgGAAIgaAEg");
	this.shape.setTransform(47.8196,35.8704);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AilGiIg9hIQgRALgUADIgMADIgJAHIgOAAIgXAHQgPAAgOgKIgXgRQgPgHAAgOQgFgKgDgKQgGgHgDgHQgRgbAAg6QAAgeAFgiIAXhMQAUhCAIghQAKg5AIgcQAHgbAWgzQAWg0AHgbIAKgoQAGgYAGgPQAJgYAbgrIACgFQAPgIAVgHIA6gRIBUgLQBbAAAaAHQAaAHA0AbQBaA0A0BEQAhAsAUAuIgCAAQgDAXAEApIgBACQgBACAAADIABAGQAAAHgEAOQgBAFABASQALBtARA9QAFAXALAMIADACIANAtQAJAvACAHIASApQAJAfgVAfQgUAbggADIg0AAQgaAHglAtQgpAsgXAHQgaAHgugSQgxgRgYAAQgUAEgkAUQgjAVgUAAQgvAAgogwgAgVgcQgcAAgMAlIgGAbQgRAlADALIAXAsQAOAKAPgDIAzgVIARgDQAMgKAAgfQAAgsgdgbQgMgcgVAAIgKABgAB1lBQgIAAgGAKQgXAHgJARQAAANgGAEIgGAsIADBxIAGApIAGAUIAGAKIADAHIAOAcIAMAMQARAOAdAHIAUADQARAAASgOIAOghIAGgKQAGgUgGgpIAAgRIgJg0IAAgDIgfhEIgDgVIgGgNIAAgRIgGgYIgGgKQgFgLgSgHIgDAEIgOAHIgGgEgAiIlIQgGAOgUANIgMAYIgLARIgPAOQAAAKgIADIgYApQAAALgIAAQAAAKgJADIgJARIgCARQgMAcAJAlIAIAfIAGAHIAAAKIADAHQAAAQAOAHIAPARIARAAIAagEQAGAAAXgUIAXgUIASgeIADgRQARgVAAgbIAJgRIAAgtIACgDIAGhLIADgDQADgcgJgiIgOgUQgJgLgLAAQgVAHgLAOg");
	this.shape_1.setTransform(49.5873,46.575);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgKFJQgVgEgpgKQgcgHgPgFIgHgCIgegTIhEgyIgsglIgQgVQgPgTgUgXIgVgYQgKgWgDgVIAAgFIAHgdQAKg4AIgcQAHgbAWgzQAWg0AHgbIAFgSIAKgMIAQgSQAGgGANgJIAVgGIAngNQBhgdA0gLIAjAHIAFAEQAOAKAGADQAIAEAPADIAZAGQAHACAMAGQANAHAGACQAMAEAXADQAYAEALADQAIADAaANQASAJANACIABACQAIAHANASIADAHQAEAGAIAJIASAcIAIALIAAAFQAKBjADBUQACAzgFAdQgCAOgFATQgPAOgWAZQgeAigSAPQgKAIgDAFIgDAHIgcARQgcAQgZALIgjAJIgyARIgEABIgSACIgLAAQgXAAgbgEgAACAgQgbAAgMAmIgGAbQgRAlADALIAXAsQAOAKAPgDIAzgVIARgDQAMgKAAgfQAAgsgdgcQgMgcgWAAIgKABgACNkEQgIAAgGAKQgXAHgJARQAAANgGAEIgGAsIADBxIAGApIAGATIAGAKIADAHIAOAcIAMANQARAOAdAHIAUADQARAAASgOIAOgiIAGgKQAGgUgGgoIAAgRIgJg0IAAgDIgfhEIgDgVIgGgNIAAgRIgGgYIgGgKQgFgLgSgHIgDAEIgOAHIgGgEgAhwkLQgGAOgUANIgMAYIgLARIgPAOQAAAKgIADIgYApQAAALgIAAQAAAKgJADIgJARIgCARQgMAcAJAlIAIAeIAGAHIAAAKIADAHQAAARAOAHIAPARIARAAIAagEQAGAAAXgUIAXgVIASgeIADgQQARgVAAgbIAJgRIAAgtIACgDIAGhLIADgDQADgcgJgiIgOgUQgJgLgLAAQgVAHgLAOg");
	this.shape_2.setTransform(47.1683,40.49);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AhrGSQgGgIAAgQQAAgYAJgfIAFgQIAIgRQAHgPAOgPQAHgHAFgCQAEgDAIgDIANgDQAHAAAJADQAIADAEAFQAEAFACALQADAJAAAIIgEAOQgMAmgZAhIgGAKIgCAIQgDAFgEACIgMADIgJAIQgHAHgHABIgCAAQgMAAgGgNgACEGMQgNgDgJgIQgLgJgJgSQgKgSgEgRQgDgMgBgTIgBgVIACgPIADgKQAFgKATgBQAPgBANAGQAOAGAIALIAHAOIAPAiQAEAIABAFIAAASIACAVQAAAFgCALQgCAKgDAEQgEAHgKACQgGABgHAAIgNgBgAkEFoQgFgDgCgFQgDgGACgSIADgSQACgKAKgOIANgSIAUgbQAKgQAGgHQAFgHANgLQASgPAMgEQAKgEAGAEQAEACAFAKIAIAKQAEAIgCANQgDAYgeAgQgoAsgmAeQgKAIgHAAIgDAAQgEAAgEgCgAmrD0QgLgDAAgQQAAgOARgZIAVgcQAHgIAbgVQAYgRAJgFQAdgRAcABQAIABAFgBIANgDQAFABAEAEQAEAEABAGQACAKgHAMQgJAPgUAPIgkAZIgYAUQgNAKglATQgVAKgMAEQgFACgEAAIgFgBgAFeDtQgcgBgVgRIgIgFIgIgCQgMgCgMgHQgHgDgCgFIgEgLIgFgFIgFgFQgFgGAAgJQABgIAFgGQAIgKASgIQAMgFAHgBQAIgBAKABQAPACAdAKQAbAKAMAHIAJAGQAHAGAHAKQAFAGADAGQAHAQgLAPQgDAFgJAFQgVAMgYAAIgFAAgAmcAtQgNgBgKgCQgLgDgEgFQgEgEABgHQAAgGAEgEQALgGADgFIADgIQADgFAIgEQATgIAZgDQARgCAdAAIAiABQAVABAOAGQAJADACAFQADAEgCAGQgBAEgFAEQgCACgQAJQgFADgBADQgBADAAAGQAAAFgGADQgFADgFAAIgLgDIgLgCQgIgCgOADIgjAFQgPABgMAAIgJAAgAD9ApQgKgBgFgGQgFgGAAgLQAAgJAEgLIAGgQIADgKIADgJQADgFAIgFQA1gkBOACQAPABAEACIANAGIALACQAIABADADQALAHgCAOQgCAMgMAIQgFAFgQAHIhLAiQgfANgLADIgZAEIgTABIgFAAgAjfg0IgHgEIgHgFQgFgDgJgCIgXgHQgRgEgJgHIgLgLQgIgGgOgFQgZgJgQgMQgFgDgDgEQgDgGABgIQACgHAFgFQAHgHASgFQAUgGANACQAGAAASAGQAbAJAMAKQAGAFAKALQAJAMAGAEIAIAHQAGAEACADQAIAMgFANIgCAGIABAFQACAIgFAFQgEAEgGAAIgDAAgAC9h8QgKgGAFgSQAGgSAUgTQAWgVAzgiQAZgQAMgDQANgEAZgCIASgDQAKAAAGAGQAIAKgIANQgFAIgNAJIhlBCQgYAQgRAIIgXAJIgKABQgGAAgEgCgAjVi2QgIgFgKgKQgOgPgHgIQgJgMgHgOQgOgWgNgbQgNgYgBgQQgBgLAFgHQAGgFAGgBQANgDALAHIAMALIAnAtIAvA4QAHAJABAEQADAHgFAHQgHAEgCAEIABAKQAAAGgFAGQgEAGgHABIgIABQgIAAgIgEgABCjTQgJAAgGgGQgEgFAAgKQAAgZAOgTIAMgPQAFgHAOgXQAKgTAKgJIAVgTIAOgRQAFgGAKgFQAHgFAGAAQAJAAAGAJQAFAHAAAKIAAAKIACAJQABALgEALQgEAIgIANIgVAdQgfAqglAXQgFADgHADQgHACgGAAIgCAAgAgtjcQgEgBgFgIQgSgbgJgeIgOg/QgDgTAEgUQAEgQAHgFQAGgFAKABQAIABAGAGIAFALIAQAvQAFASAGAhIACAVQAAAKgDAOIgCAOQgCAMgFAEQgEADgEAAIgGgBg");
	this.shape_3.setTransform(47.67,40.2951);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AAIGZQgHgDgBgJIABgPIAFgqQACgaAEgQQACgKAFgEQAEgDAFAAQAFAAADADQAFAFABAJIgDAQQgGAXgBAvQgBANgFAGQgFAHgHAAIgGgBgAjAGDQgIgBgDgGQgEgGAEgIIAHgIIAHgGIAKgHIAIgKIAGgKIADgIIAFgHQAHgHAOgXQAGgLAHgDQAGgDAHAFQAHAEgBAIQAAAFgFAIQgOAXgJALIgEAGIgCAGIgFAHIgMAQQgCADgOANQgLAJgJAAIgBAAgAD5FXQgGgDgGgMIgbgsIgGgLQgDgDgGgEIgQgLQgIgFgCgEQgEgHAEgHQAEgHAJAAQAGABAIAFIAMAJQARAMAEAFIAFAJIAHANIAWAiIAHAKQAEAGgBAFQgBAIgIADIgFABQgFAAgFgDgAlCEJQgEgEAAgFQgCgLAJgIIAGgGIAGgGQAGgGAJgGIARgJQAJgGAbgZIAKgGQAJgCAFAGQAGAGgCAJQgBACgIAJIgZAVQgNAKgMAHIgLAHIgSASQgHAHgGABIgBAAQgFAAgEgDgAm5CRQgEgFABgGQAAgJAMgGIASgIIAOgIQAHgCANAAQAHgCAOgFQAGgCAOgBIAlgEQAOgBAGAEQAGAEAAAHQgBAIgGAEQgEACgJABQgnACgQAFQgUAHgKABIgLACIgcAOIgKADQgGAAgFgFgAD+CQIgEAEIgEABIAIgFgAGkBeQgGAAgQgFQgYgGgXABQgPABgGgDQgFgCgEgEQgDgFABgFQACgJAKgCQAEgBANAAIAeAAIATAFQAMADAHABIAOAAQAIAAAEAFQADAEAAAGQgBAGgEAEQgGAGgLAAIgDAAgAkHgMIgjgFQgZgHgOgBIgVgDIgUgEIgMgCQgGgCgCgHQgCgHADgFQAFgGAKgBIAQACIAcAFQAUADAWAFIARAEIAVABQAKACADAEQAGAEgBAIQgBAHgHAEQgCABgGAAIgHAAgAEyhbQgKAAgFgDQgGgEAAgIQAAgIAHgEQACgCALgBIAQAAQAIAAAEgCIALgFQAHgDAPgCIAOgFQAJgDAFgBIAPAAIANgBQAHACADAFQAEAFgCAHQgDAIgLADIgRABIgXAFQgSAFgKAEIgLAEQgHACgKABIgSAAgAjvh0QgGgBgFgFQgQgRgKgHIgQgKQgTgNgPgeIgHgPQgFgKAAgGQgBgLAHgEQAFgEAHACQAHABACAGIADAJQACAJAHALIAKAQQAFAGAJAHIAQAMQALAIATASIAHAJQADAIgGAHQgEAEgGAAIgEAAgAiGjLQgEgDgGgNQgQglgEgTIgEgJIgFgHQgCgEAAgJIAAghIABgJQACgDAEgDIAHgBQAKgBADAJQADAGgBALIAAAWIADAHIAGAPIAFAPQAEAPANAcQAEAIgBAGQgCAIgHACIgFACQgEAAgEgDgAC5j3QgEgIAGgHQACgDAIgDQAdgNAJgGIASgNIATgKIASgOQAGgEAFgBIAHAAQAGACACAEQADAEAAAFQAAAGgIAHIgNAIIgLAJIgLAFQgFADgPAKQgYAQgaAKIgIACQgKAAgDgJgAAmkrQgGgCgEgIQgCgFAAgLIABg3QAAgLACgGQAEgKAIgCQAEgBAGACQAEACACAEQACAFgBALQgDAbABAcQABAOgCAHQgCAGgFADQgDACgEAAIgDAAg");
	this.shape_4.setTransform(48.1003,38.8854);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AAJGWQgEgCgDgEQgCgDAAgCQAAgHADgEQAFgFAGAAIABAAQAFAAAEADQAEAEABAFQABAFgDAFQgDAEgFACIgEAAIgGgBgAilF9QgIgBgDgHQgBgCAAgDIAAgFQABgFAFgDQAEgDAGAAQAIABADAIQADAHgFAHQgEAGgGAAIgDAAgAETFCQgEgFABgGQABgFADgEQAEgEAFABQAAAAABAAQAAAAAAAAQAAAAAAAAQAAgBAAAAQAIABAEAHQAEAHgDAHQgEAIgJAAQgHAAgEgGgAB5EiQgFgFABgGQABgFAEgEQAEgEAEABQABAAAAAAQAAAAABAAQAAAAAAAAQAAgBAAAAQAIABAEAHQAEAHgEAHQgEAIgIAAQgHAAgEgGgAgbEdQgHgBgDgHQgCgCAAgDIABgFQABgFAEgDQAFgDAFAAQAIABAEAIQADAHgFAHQgFAGgGAAIgDAAgAkoDnQgFgBgEgEQgCgEAAgDQgBgFACgDQABgDAFgDQAFgDAFACQAGABADAFQADAFgBAFQgCAGgEADQgDACgFAAIgDAAgAigDcQgIgDgBgJQgBgGAEgFQAFgFAFABIABgBQAKAAADAJQAEAJgHAGQgEAFgGAAIgFgBgAELCdQgGAAgEgFQgEgFAAgGQABgFADgEQAFgEAFABQAAAAABAAQAAAAAAgBQAAAAAAAAQAAAAAAAAQAIABAEAHQAEAIgEAGQgEAHgHAAIgCAAgAmuCLIgDgHIAAgFQABgGAFgEQAFgDAGABQAGABADAFQADAFgBAFQAAAFgFAEQgEAEgFAAQgHAAgEgFgAjLCBQgJgEAAgJQAAgJAJgEQAHgDAGAEQAFADACAHQABAHgFAFQgEAFgGAAIgGgCgAGiBSQgIgBgDgGQgCgCAAgDIAAgFQACgJAKgCQAJgCAFAIQAFAJgFAIQgFAFgGAAIgCAAgAjdAYQgIgBgDgHQgBgCAAgDIAAgFQABgFAFgCQAEgDAGAAQAIABADAHQADAHgFAHQgEAGgGAAIgDAAgAExAIQgHgBgDgHQgCgBAAgDIABgFQABgFAEgDQAFgDAFAAQAIABAEAIQADAHgFAGQgFAGgGAAIgDAAgAl6hGQgEgEgBgFIABgFQABgFAFgDQAEgDAFABQAFAAAEAFQAEAEAAAFQAAAGgEAEQgFAEgFAAQgGAAgEgEgAivhJIgCgFIAAgGQABgDACgCQAFgHAJACQAJABACAKQACAIgHAGIgGADIgEAAQgIAAgDgHgAF/iDIgCgFIABgHQAAgCACgCQAFgIAJACQAKACABAJQADAIgIAHIgGACIgEABQgHAAgEgHgAh9iaQgIgBgDgHQgBgCAAgDIAAgFQABgFAFgDQAEgDAGABQAIABADAIQADAHgFAHQgEAFgGAAIgDAAgADxijQgJgEAAgJQAAgJAIgEQAIgDAFAEQAGADACAHQABAHgFAFQgDADgFABIgDAAIgFgBgAkzjsIgFgFIgBgHIABgFQABgFAEgCQAFgDAGABQAFABADAEQADAEAAAFQABAEgDAEQgDAFgFABIgEAAQgDAAgFgCgAB7j8QgFgGADgIQADgKAJABIABgBQAFAAAEAEQAEADABAEQABAFgCAFQgCAEgEADIgHABQgGAAgFgFgAgKkIQgFgBgDgEIgCgHQgBgGAEgFIAGgEIAHAAQAEAAADAEQAEADAAAFQACALgKAEIgEABIgFgBgAiLktQgJgEAAgJQAAgKAIgEQAIgCAFADQAGADACAHQABAHgFAFQgEAFgGAAIgGgBgAEDkyIgDgFIAAgFQABgJAJgDQAJgDAGAHQAFAHgDAIQgCAIgJABIgCAAQgIAAgDgGgAA6l6QgJgEgBgIQgBgHAEgEQAFgFAGAAIABAAQAJAAAEAJQADAIgGAHQgEAEgGAAIgFAAg");
	this.shape_5.setTransform(46.4565,40.5821);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.PoppedGhostButton}]}).to({state:[{t:this.shape_1},{t:this.shape}]},2).to({state:[{t:this.shape_2},{t:this.shape}]},2).to({state:[{t:this.shape_3}]},2).to({state:[{t:this.shape_4}]},2).to({state:[{t:this.shape_5}]},2).to({state:[]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,-13.9,98.5,121.10000000000001);


(lib.GhostPopObject_mc = function(mode,startPosition,loop,reversed) {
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
	this.PopButton = new lib.GhostPoppedAnim_mc();
	this.PopButton.name = "PopButton";
	this.PopButton.setTransform(49.2,46.6,1,1,0,0,0,49.2,46.6);

	this.timeline.addTween(cjs.Tween.get(this.PopButton).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.GhostPopObject_mc, new cjs.Rectangle(0,0,98.5,93.2), null);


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
	this.PoppingAnim = new lib.GhostPopObject_mc();
	this.PoppingAnim.name = "PoppingAnim";
	this.PoppingAnim.setTransform(82.8,957.25,1,1,0,0,0,49.2,46.6);

	this.timeline.addTween(cjs.Tween.get(this.PoppingAnim).wait(1).to({x:95.35,y:925.1},0).wait(1).to({x:95.7,y:891.9},0).wait(1).to({x:83.75,y:857.65},0).wait(1).to({x:59.55,y:822.3},0).wait(1).to({x:60.8,y:791.25},0).wait(1).to({x:66.4,y:759.2},0).wait(1).to({x:76.35,y:726.15},0).wait(1).to({x:90.6,y:692.1},0).wait(1).to({x:109.2,y:656.95},0).wait(1).to({x:122.15,y:635.1},0).wait(1).to({x:123.5,y:613.6},0).wait(1).to({x:113.25,y:592.4},0).wait(1).to({x:91.4,y:571.55},0).wait(1).to({x:57.95,y:550.95},0).wait(1).to({x:49.9,y:532},0).wait(1).to({x:49.2,y:510.35},0).wait(1).to({x:55.75,y:485.95},0).wait(1).to({x:69.65,y:458.8},0).wait(1).to({x:90.9,y:428.95},0).wait(1).to({x:118.6,y:406.25},0).wait(1).to({x:132.4,y:381.5},0).wait(1).to({y:354.7},0).wait(1).to({x:118.6,y:325.85},0).wait(1).to({x:90.9,y:294.95},0).wait(1).to({x:76.15,y:283.9},0).wait(1).to({x:68.75,y:268.7},0).wait(1).to({y:249.45},0).wait(1).to({x:76.15,y:226},0).wait(1).to({x:90.9,y:198.4},0).wait(1).to({x:115.4,y:172.4},0).wait(1).to({x:127.65,y:145.6},0).wait(1).to({y:118.05},0).wait(1).to({x:115.4,y:89.7},0).wait(1).to({x:90.9,y:60.55},0).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,181.7,1003.8);


// stage content:
(lib.andersonabby_8944_1327933_Anderson_Abigail_GhostHuntpoppinggame = function(mode,startPosition,loop,reversed) {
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
	this.Object.setTransform(76.05,379.15,1,1,0,0,0,90.9,508.9);

	this.timeline.addTween(cjs.Tween.get(this.Object).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(530.8,1164.9,-413.49999999999994,-290.80000000000007);
// library properties:
lib.properties = {
	id: 'D3B17E41CDC43D4B8981EEC777C72F95',
	width: 1024,
	height: 768,
	fps: 12,
	color: "#9900CC",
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
an.compositions['D3B17E41CDC43D4B8981EEC777C72F95'] = {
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