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


(lib.Tween5 = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("Alex Kelly", "51px 'Sitka Text'", "#FFFFFF");
	this.text.textAlign = "center";
	this.text.lineHeight = 76;
	this.text.lineWidth = 501;
	this.text.parent = this;
	this.text.setTransform(0,-50.9);

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-252.6,-52.9,505.29999999999995,105.9);


(lib.Tween4 = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("Alex Kelly", "51px 'Sitka Text'", "#FFFFFF");
	this.text.textAlign = "center";
	this.text.lineHeight = 76;
	this.text.lineWidth = 501;
	this.text.parent = this;
	this.text.setTransform(0,-50.9);

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-252.6,-52.9,505.29999999999995,105.9);


(lib.movingLine_mc = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#B87D25").ss(8,1,1).p("EG1cgC8IYkgLEHScgDJIT3gJEF8/gCjIWKgKEFMFgCNITjgIEFj+gCXIUrgKEGXhgCvIZhgLEEZfgB2IR1gIEDtYgBiIRXgIEEDKgBsIR2gIECsTgBFIOugHEC/ggBOISmgIEClQgBBQAcAAAdAAQA5gBA5AAIBMAAEClQgBBIg5gBQgKAAgJAAIuzgBECVRgA5IP/gIEDWYgBYISlgIEBaVgAfIZhgLEAmzgAIIUqgJEA/0gATIWJgKAtdAPIX+gLEhPzAAsIRXgHEg6BAAjIR2gIEgjsAAZIR2gIAO5ACITjgIEB4QgAsIYlgLEhmzAA3ISlgJEh9rABBISmgIEiVQABMIjkAAQgJAAgKAAIljgCEipHABMIBNAAQDtgBDtgBIB2AAIJagHEiQ4ABJIOvgGEjkCABmIZhgLEkXlAB+IUrgKEj+jAByIWJgKEjGHABZIYlgLEkveACIITjgJElL1ACVIX/gLEliEACfIR2gIEl4ZACpIR2gIEmlLAC9ISlgIEnToADSIjkABQgJAAgKAAIuzgBEnPQADPIOvgGEm8DADHISmgIEmOLACyIRXgHEEvugCAIX/gL");
	this.shape.setTransform(3112.3,21.05);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.movingLine_mc, new cjs.Rectangle(-4,-4,6232.6,50.1), null);


(lib.alexLeg_mc = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(5,1,1).p("AD2rvQABAHAAAIQAPC3gsC4QgkCRgCALQgSBrAaBfQALAoArCZQAlCKgIAbQgCAIgKAEQgeAOhkgOQhigNhbgZQi4gxg/g1QgCgBgCgCQg2gwAFhZQABgSApjVQAiixAFisQAAgGAAgGQgDgHgBgHQgJgigCg5QgBg1AGguAlPDnQABADADABQgpB9gJAtQgRBQASAzQApB1EUBKQCaApCAgaQCNgdAahjQAPg5gthNQgqhHg0gcIACgG");
	this.shape.setTransform(39.0106,75.2164);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#C3C3C3").s().p("Ag/DzQkUhKgph1QgSgzARhPQAJgtAph9IAUgTIAEADQA/A1C4AxQBbAZBiANQBkAOAegOIAFAQIgCAGQA0AcAqBHQAtBMgPA5QgaBjiNAdQgyAKg2AAQhUAAhegZg");
	this.shape_1.setTransform(39.0106,123.6414);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#5C443B").s().p("ACtIoQhigNhagZQi5gxg/g1IgDgDQg3gwAFhZQABgSAqjWQAiiwAFisIAAgMIgFgOQgIgigCg5QgCg1AGguQAYAIAZAHQBZAWBngFQCYgGCOg8IACAPQAPC3gtC4QgkCRgCALQgRBqAZBfIA3DCQAkCKgHAbQgCAIgLAEQgPAHggAAQghAAgygHg");
	this.shape_2.setTransform(34.5679,55.9125);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.alexLeg_mc, new cjs.Rectangle(-2.5,-2.5,83,155.5), null);


(lib.alexHead_mc = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#8C3646").ss(1,1,1).p("AgHgNIAAABQABABABACQAEAHAEAIQADACACAEIAAAAQAAABAAAB");
	this.shape.setTransform(149.85,145.125);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#8C3646").ss(7,1,1).p("AAFgQQgCAAgBAAQgBAAAAAAQgFABgMAJAALgBQACgCACgDQgBgEgBgCAALgBQABgEAAgEQAAgCAAgCAgBgTIgCAAIAAAAQABAAABAAgAAAgTIAAAAIgBAAAgRgOQAAABAAACQAAACAAADAgFARIACAAQACgDACgEIAAAAQAAgBABgBQABgBABgBQADgDADgDIABgBAgFAUIADAAAAJANQADgEADgEQABgCACgDIAAgLAADAGIABAA");
	this.shape_1.setTransform(149.175,145.8);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(4,1,1).p("AjahwIAAAFQAjAGA2AWQAzAWBEAlQANAHAOAIQAsAXAzAeQAdARAfATQAXAOAYAP");
	this.shape_2.setTransform(142.125,112.9);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#000000").ss(1,1,1).p("AAxgsQgCgBgDAAQAEAAACAAQAAAAgBABgAA4gqQAAAAAAABQgDAAgBgDIAAAAQADAAABACQgCgBgCgBQgBAAgCAAQgIACgFACQgJADAAAOQAAAKAMAFQAHADAGABQAMAAAEgEQADgCABgDQABgEAAgGQAAgDgCgEQgDgDgEgEQgEgDgEgCgAA0gsQAAgBAAAAQgBAAgBAAQABAAABABgAgCgpQgBAAAAAAQgFAAgWAVQAAABgBAAQgBACgCABQAEgEAEgEAgOgrQAEgCAEAAQABAAADAEAAHAWQABgFADgHQAIgWAAgLQAAgJgJgFQgGgEgGAAAgsgQQgHAAgJgFQABgBALADQADABACABQAGgKACgCQALgLAKgDAgyABQgBgEAHgMQAAAAAAgBQABgBAAAAAgsgQQACAAAFgCQgDABgDAAAgvgBIAAgEIAAAAQABABAAACQAAACABAGQAAAEAAAEQAAAAABABQgBgBgBAAQgCgKAAgDIABgCQgCABgBABQgEAFgCADQgKgGgGgDAgkgKQADgFADgFQACgCACgCIAAgBQAFgHAHgLAgjgOQgBABAAADQgEALgFAFAgjgOIABgCAgugCQgBAAAAABAg7ALIABAAQABACACAGIAAAAQABABABACQACADAFAEQgEgCgDgBQAFAGAFADQALAHAFABQAHACAMAAQABAAABAAQAFAAAFgDIABAAQABAAABgBQABAAABAAQAIgBAEgCQACAAABAAQACgBABAAIAAAAQgCAAgCAAIAAAAIAAAAQgDAAgCAAQABgBABAAQACAAACABQABAAACAAAg7ALQgBAEACACQABABACABQAGADAIADQABAAAAABQADABACABIABAAQABAAABABIACAAQACABAGACQACABAFAAIAAAAQgIgHgNgHQgFgCgDgCQAAACAAACQABACABACQAAABABABQACADACADQABABABAAQgGgBgEgCQgBAAAAAAAg5ATQACABACACQAHAEAJAFAg5ATQABACACADQAAABABABQgLgGgGgJQABAFADAFQAEAEAGAGQARAPAWAAQAFAAAGgBAg6ARQAAABABABAgsATQgBgDgBgCQgFgDgFgCAg6ALQAIAHAIAFQAEADADACAgtAdIAAAAQAIAEADACQAJAEAFABQABAAABABIANAAQgBgBgBgBQgBgBAAAAQgBgBAAAAQgDAAgDgBQgHgBgHgBQgDgBgDgBQAHAEAIAEQABAAABAAQAFAAAEgBQABAAABAAQABAAABAAQACgBACAAQAAgBABAAQABAAABgBIAAABQACAAACgBQAAgBAAAAQABgBABgBQAAAAAAAAQACgCABgDIgFAAIgHAAQADgCAFgEAghAdIABAAQAKAEAHADQAEACACABQADABABABIALAAQAAgBAAAAQAAgBAAgBQAAgBAAgBQABgBACgCIAAAAQACgCADgDIgDAAAgiAcQAAAAABABQABAAABABQAIAEAIACQADABAEABQABAAACABQAFABAGAAQACAAACAAQACgBABgBQABgBABAAQgEgBgBgBQAAgBgBgBQgBAAAAAAQgBAAgBAAQAAgBAAAAQAAgCAAgCQAAgDABgDAAIAhQABAAAAAAQAEABADABQABAAAAABQABAAACAAAACAkQACgBACAAQAAgBAAgBQgDgBgEAAIABABQACABAAACgAAIApQABgBABAAQABgBACAAQACgBACAAQABgBAAAAQgCAAgBAAQABgBAAgBAAIApIABAAQACgBACgBQAEAAAEgBQABAAABgBQgDAAgDABQgCgBgCABQgEAAgDAAQgEAAgDAAQgEgBgEAAQgDgCgDgCQAHAAAHgEIAAgBIAAAAIAAABQADABAEACQABAAABABAAIApIgCAAAAFAqQABAAACgBAAbAlIAAABIAAADIgSAAAgjgOQgHAHgEAFAhFgNQgBADgBADQgBAEAAADQAAABACAAQAGAFAFAFAhGALQgBgBgBgCQABAAABABIABABQAFAEAGADAhFAKQAFAEAHAF");
	this.shape_3.setTransform(67.0667,155.225);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#000000").ss(3,1,1).p("AH0EWQAAAAAugcQAqgaAFAAQAEAAAJAFQAIAEAGAAAprjrQADgJAcgQQAdgRASAAQA8AAAsAuQAcAcAJAfQAFAQAAAQQAAAYgXAcQgXAdAAATQAAANARATQAHAGAFAEQAJAGAIABQACAAACAAQAAgFgEAAIAAgCQABgCADgDABEitQAAAEgEAAQAuAQA/AHQAaADAUADIABAAQASACAOACQAKABAIABQAPACADAAQAsAIBGAXQBFAXAdAFAELh7QgCAJgFAjQgFAjAAAKQAAArAZAlQAcApAqAAQAyAAAmg4QAcgoAJgv");
	this.shape_4.setTransform(112.725,146.45);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().s("#000000").ss(5,1,1).p("AnsBsQAAAAABABQABAAABABQAMADAMADQAiAJAlAIQABAAABAAQAGAaAJAYQAJAXAKAUQAGAMAIALQAIANAKAMQA0BABcAbQCRArAXAFQBcAXBaAAQEQAACEhbQCahqAAj0QAAgZgJglQgIglAAgWQAAgnAhhSQAihTAAgyQAAgLgBgKAm2mIQgBgBgCgCQgQgMgVgIQgwgUg8AAQhqAAgtA/QgcAogHBGQgBABAAACQgCAWAAAZQAACRCIBiQAEADAEADQAVAOAWAM");
	this.shape_5.setTransform(118.7,148.1);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f().s("#000000").ss(2,1,1).p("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");
	this.shape_6.setTransform(104.175,93.55);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#8C3646").s().p("AgnBhQgLgEgPgJQgIgEgGgFQgMgLgCgYQgFgEgBgGIgBgLIABgFIAAgBQgDgIABgPIACgUIABgYQgCgLAAgFQAAgJAFgGQABgEADgDQADgFAGgBQAEgBAEABIAGAAQADAAARAGIADACQAGgDAHACIAPAFIANADIANAFIAQAKQAFACAKACQAKABAFACIARAJIAAAAIABgBIADgDIABgBIAGgDIADAAIAGABIAGADIADAEIAAACIABAHIAAAAIgBAFIgBAAIAAACIgFAFIAAACQABAEAAAFIgCAOIgCANQgDARgMARQgHAKgSARIgTAQQgFAEgOAFQgSAHgQAAQgKAAgJgDgAAAAPQABAEgBADIAAACIgBACIAAAAIgFADIgDABIABADIAAADIAAAAIADAAQAFgCAGgFIABgCIAFgEIAQgSQgGABgHgCIgFgBIgBgBIgHgCIgDgCIgCgBIgBgBIgIgEIgOgEIgCgBIAEAGIADAFIABADIAAADIgBACIAAADIABAAIABAAIADABIAGgBQAHAAADAGg");
	this.shape_7.setTransform(149.4857,144.203);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#C3C3C3").s().p("AgxAZIgJgEIAAgBIAAgHQAFgGAEgLIAGgJQAVgWAGAAIABAAQAGABAHADQAHAGAAAIQABALgIAWIgDAMIgJAGIAAAAIAAABQgHAEgHAAQgJgGgMgIgAAagCQgNgFAAgKQAAgNAKgEIANgEIADABQAAAAAAABQABAAAAAAQABABAAAAQABAAAAAAIAAgBIAIAFIAIAIQABADAAADIgBAKQgBADgCACQgEADgMAAQgHgBgGgCg");
	this.shape_8.setTransform(68.4,154.6);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#DBA284").s().p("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");
	this.shape_9.setTransform(118.7,136.4);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#735545").s().p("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");
	this.shape_10.setTransform(103.75,93.55);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.alexHead_mc, new cjs.Rectangle(-1,-1,210.4,195.2), null);


(lib.alexBody_mc = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(3,1,1).p("AhUB2QBUghAfgbQA2gvAAhQQAAgTgLgd");
	this.shape.setTransform(68.95,136.45);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(5,1,1).p("AAWsIQAeg/Awh5QACgDABgDQBLjBACAAQAxAABQAZQBTAZBKAmQC7BgggBYAHYqDQAQggAVgkQBQiLAWgbABkvHQgKgFgUgFQgUgFgKgFIkjAAQh5AahWBAQhoBNAABnQAABoD7BsQCdBECHAfQDjAzBfAyQCoBWAKCbQAFAAAFAFQAFAFAFAAQAAgKAFgYQACgLACgKQABgIAAgGQAAgBAAAAQAAiIhghkQgSgSgWgSQgWgSgcgTIAAAAQgPgKgPgJQgPgJgPgIQgMgHgNgHQgEgDgEgCQgSgJgTgKQhSgogpgTQhIgjgpgZQh3hHgfhQQAOgcAcgIQAOgEAiAAQAoAAAlANQAXAJAOAMQACAAABABQABABABACQACABABABQABAAAAABAGlm+QgHgHgBgIQgCgFAAgUQAAgWAQgoQABgCAAgBQADgGACgHQAAAAABgBQADgGADgHQALgZAPgeQADgFADgFAFAnwQADgDAEgCQABgCAEgCQAmgdA1gcIAAAAQAEgCAEgCAAAreIABAAQABABABABQAuA1BdAzQAvAaBRArQAEADAFADQAMAGAMAHQAEACADACAESohQADADgHAGQADADACADQAGAIAHALQAFAJAFALQADADACAEIACABQAAABABABQABACACACQAMANARALQAFADAHAEAHRqJQADADAEADQAEADAGAEQATAOAcAVQBAAuAnAmQB5B2AACLQAAB3hBA/QgiAgg1AUQgkANgsAJQAAgEgFgJQgFgIAAgOQAAgfAHglQABgHACgIQACgMADgMQAPg7AAgYQAAhfgchRQgchQg2g9AgJrrQAFAGAEAHAgJrNQACgDADgEQACgEACgFIAAgBQAKgQAMgaApiDGQgDhcgVh9QgmjkAAhPQAAhlAph0QAzh7ASgzAptDbQANAmgZAYQgQAPgJAIQgMALgHANQAAABgBABQgCADgBAEQgUAEgVAPQgeAVAAAUQAAALATANQAUAOAVACQgRAPgIAJQgIALgEAVQgBADAAAFQgBAHgBAJAH/MrQAAgCAAgBQAAgYgCgDQgFgFghABQARgPAngCQAVgBArgCQAHgugOgdQgFgKgIgIQgEgEgFgEQgXgTgsgIQhDgJgggFQg6gJgcgTQgcgUh0guQh2gvgcgRQgdgSkXgzQkfg0hcAAQgHAAgHABAraH1QgVAkAJAyQA1gGA2gCQABAAABAAQABgBAAABQEIgNEcBLQEQBIDUCAQAKAFAJAGQACABABABQAIAFAKAFQAWARAPAkQABACAAACQACADABAEAp3JuQgHgFAGAAQAAADABACQAHD3DYCZQDACKDxAAQC3AACTiAQA3gvAmg1AJZgaQAQAZASB5QAQBsAAAmQAACogdCCQgDAQgFAPAJPKlQAUgnAAgnQAAgBAAgBAH+MwQABgBAAgDQAAgBAAAAQgBAEgCADQACgBAAgBgAHtOzQAUgJASgYQAUgaAAgUQAAgOgFgIQgHgIgXgRQACgFACgFAIEM1QgCgCgEgD");
	this.shape_1.setTransform(75.25,115.95);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#5C443B").s().p("AlKCaQjYiagIj1IAAgFIAAgnQEHgMEcBLQEQBIDUB/IATAMIADACIASAKQAWAPAPAlIABADIgeAMQgmA1g3AvQiTB/i3AAQjwAAjAiJg");
	this.shape_2.setTransform(67.525,202.7668);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#C3C3C3").s().p("AFPFiIABgPIAAgBQAAiIhghjQgSgTgWgRQgWgTgcgSIAAAAIgegUIgegQIgYgOIgJgEIglgUIh6g7QhIgigqgaQh3hGgehRQAOgcAcgIQANgEAjAAQAnAAAlANQAXAJAQAMIACACIADACIACACIABABIgVAqIgLgNIALANIgBABIgFAJIgFAHIAFgHIAFgJIABgBIAAAAIACACQAuA1BdAzIB/BGIAJAFIgFAIQADADgHAGIAFAGIANATIAKAUIAGAHIABABIAPgNIAHgFIAFgEQAmgdA1gcIAAAAIAIgEIADABIAAABIgFANIgCAEQgQAoAAAVQAAAUACAFQABAHAHAHQgHgHgBgHQgCgFAAgUQAAgVAQgoIACgEIACAFQA2A9AcBQQAcBQAABeQAAAZgPA8IgFAXIgDAPgACDgSIADAEQAMANARAKIAMAHIgMgHQgRgKgMgNIgDgEIgBgCIABACgAitkPIAAAAg");
	this.shape_3.setTransform(92.725,69.65);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#BF423F").s().p("AHhO0IgDgHIgBgEQgPgkgXgRIgRgKIgDgCIgUgLQjTh/kRhIQkbhLkIAMIgBAAIgCAAQg2ACg1AHQgJgyAVglIgCARIACgRIACgIQADgUAJgLQAHgJASgPQgWgCgUgPQgSgNgBgLQAAgUAegUIApgTIAOgCQBcAAEgA0QEWAzAdASQAbARB3AwQBzAuAdAUQAcASA6AJIBjAOQAsAIAXATIAJAIQAHAIAFAKQAOAdgGAuIhBAEQgmACgRAPQAhgCAFAFQACADAAAYIAAADIgDAHIACgBIAGAEQAYARAFAJQAGAHAAAPQAAATgUAbQgSAYgUAJgAIyKkQgXgTgsgIIhjgOQg6gJgcgSQgdgUhzguQh3gwgbgRQgdgSkWgzQkgg0hcAAIgOACIADgIIABgBQAIgNALgMIAZgWQAZgYgMgnIALgVQgEhbgVh/QgljiAAhQQgBhkAph0QAzh7ASgzQABBoD6BsQCdBECHAeQDjA0BfAxQCoBXAKCaQAFAAAFAFQAFAFAFAAQAAgJAFgYIAEgVIgEAVQgFAYAAAJQgFAAgFgFQgFgFgFAAQgKiaiohXQhfgxjjg0QiHgeidhEQj6hsgBhoQAAhoBphMQBVhAB6gaIEiAAQAKAEAUAGQAUAEAKAGIADABIgCAGQgyB5gdA+IgBAAIgCgCIgDgDIgDgCQgOgLgXgJQglgOgoAAQgiABgOAEQgcAHgOAdQAfBQB3BHQApAZBIAiIB7A8IAkATIAJAFIAZANIAdASIAfATIAAAAQAbASAXATQAWASASASQBgBjAACIIAAACIgBAOIAIABQgHAmAAAeQAAAOAFAIQAFAJAAADQAsgIAjgMQgjAMgsAIQAAgDgFgJQgFgIAAgOQAAgeAHgmIACgOIAGgYQAPg8AAgYQAAhegchRQgchQg2g9IgDgGIAGgMIAAgBIAFgOQAMgYAPgeIAGgKIAJAHIAwAiQA/AuAoAnQB4B2AACLQABB3hBA/QghAfg3AVQARAYASB6QAQBsAAAlQAACpgdCBIgHAfIgEADIAAABIgxA5IAAAAgAgfEbQggAchUAgQBUggAggcQA1guAAhSQgBgTgKgcQAKAcABATQAABSg1Aug");
	this.shape_4.setTransform(75.25,113.9);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#DBA284").s().p("AgJFRIgFgHIgLgUIgMgUIgFgFQAGgHgCgCIAFgIIgKgGIh/hGQhdgygvg1IgBgCIgBAAIAWgqQAdg+Axh5IADgGQBLjBACAAQAxAABQAYQBSAZBKAmQC6BhgfBYIgKAKQgXAbhPCJQgVAlgQAgIgIgGIAIAGIgGAKQgQAegLAYIgFAOIgDgCIgIAFIgBAAQg1AbgmAdIgFAFIgGAEIgPAOgAgJEZIAHAEIgHgEIgYgNIAYANgACfCyIAAAAg");
	this.shape_5.setTransform(106.5526,33.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.alexBody_mc, new cjs.Rectangle(-2.5,-2.5,155.5,236.9), null);


(lib.alexArm_mc = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#000000").ss(5,1,1).p("AIwrUQAmAjANAeQAOAcACAlIAAABQABAUgCAWAIrrXQgEgDgFgDQhAgshBAAQiqAAiyEEQgqA+hVCSQhFB2gfAkAC2CKQAAgQgPgUQgMgOgEgFQgCgBgBgEQArgRA8g6QBRhMBZh9QBWh5A4hwQA2hqAGg4Am5DBQADgCADgCQACgCADgBQATgNATgIQAqgSArAAQAqAAAJABQAHABAJACQAGgBAGgBQAXgDAHAAQBTAABOA/QBQBDgeBBQgYhFg5guQg2grhKgRQgjgIgngCQAPgDAMgCQABAAACAAQAAAAABAAQAFAAAGgCApnH4IAAgpQAMhoBbhmQAOgPAPgOQACgCACgCIAAAAQANgNAOgKQACgCACgBQADgDAEgCAmoC6QgIAEgJADAmoC6IgGAAAmKCgQgEgCgEgCQgHgCgFgEQgPgLAAgSQAAg3AYgaQANgQApgRQAogRASgUQAcggAHg/QAqAAAbAFQAJACAIACQgDgBgCgCQgGgDgGACAmZCzQgCAAgBABQgGADgGADAmZCzIAAgEQADgBADAAQgDADgDACgAjzCXQACAAACAAQARAEAaALAmTCuQBSgUBOgDAB6BBQgrgihMgtQhQgyhbgyQgCgBgCgBAAPFaQAWAAARglQARgmAAgtQBSgPAEgCQAWgMACg0AoFKjQAFAGAHAGQBZBbB1AAQCSAABfhkQBZhdAAiAQAAg9gQgyAANFVQgBADgBACQACAAACAAQgBgCgBgDgApsHJQgBAMAAANQAAADAAAEQACAIADAIQAVBJA3BGQALAOAMANApyHMQACAPADAOQADBoBPBBQAKAJAMAI");
	this.shape.setTransform(62.7167,77.825);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#DBA284").s().p("AjUDeIgMgMIgXgbQg2hFgWhKIACgBIAAgoQALhoBbhlQAOgQAPgOIAEgDIABAAQANgNAOgLIADgCIAHgGIARgHIAMgGIADgBQADgCADgDQBSgUBNgCIgbAEQAnACAjAIQBKARA2ArQA5AuAaBGIgDAEIAEAAQAQAyAAA9QAAB/hZBdQhgBliRgBQh0AAhahbg");
	this.shape_1.setTransform(33.4,124.3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#BF423F").s().p("AhUItQAehBhRhDQhOg/hTAAQgIAAgXADIgLACIgQgDQgJgBgqAAQgrAAgqASIgCgFIgIgEQgHgCgFgEQgPgLAAgSQAAg3AYgaQANgQApgRQAogSARgUQAdggAHg/QApAAAcAFIARAEIANgnQAggkBFh1QBViSAqg+QCykECqAAQBBAABAAsIAJAGIAFADQAlAjAOAeQANAcACAlIAAABIgDAAQgGA4g2BqQg4BwhXB4QhYB9hRBNQg8A6grARIACAFIARATQAPAUAAAQIgBAHQgDA0gVAMQgEAChRAPQAAAtgRAmQgRAlgXAAIgBgFgAkKBlQBbAyBRAyQBMAuAqAiQgqgihMguQhRgyhbgyIgEgCIAEACg");
	this.shape_2.setTransform(72.55,56.225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.alexArm_mc, new cjs.Rectangle(-2.5,-2.5,130.5,160.7), null);


(lib.text_mc = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Tween4("synched",0);
	this.instance.setTransform(896.75,52.9);

	this.instance_1 = new lib.Tween5("synched",0);
	this.instance_1.setTransform(252.65,52.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},5).to({state:[{t:this.instance_1}]},6).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true,x:252.65},5).wait(7));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,1149.4,105.9);


(lib.roadLines_mc = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.movingLine_mc();
	this.instance.setTransform(1074.7,6.75,1,1,0,0,0,3112.3,21.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({x:1025.7},0).wait(1).to({x:976.7},0).wait(1).to({x:927.7},0).wait(1).to({x:878.7},0).wait(1).to({x:829.7},0).wait(1).to({x:795.4},0).wait(1).to({x:761.1},0).wait(1).to({x:726.8},0).wait(1).to({x:692.5},0).wait(1).to({x:658.2},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-2458.1,-18.3,6649.1,50.1);


(lib.alex_mc = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// alexHead_mc
	this.instance = new lib.alexHead_mc();
	this.instance.setTransform(123.1,28.95,1,1,0,0,0,137.2,180.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:104.2,regY:96.6,x:90.1,y:-56.55},0).wait(1).to({y:-57.75},0).wait(1).to({y:-58.95},0).wait(1).to({y:-57.6},0).wait(1).to({y:-56.25},0).wait(1).to({y:-54.9},0).wait(1).to({y:-53.55},0).wait(4).to({regX:137.2,regY:180.9,x:123.1,y:28.95},0).wait(1));

	// alexArm_mc
	this.instance_1 = new lib.alexArm_mc();
	this.instance_1.setTransform(41.05,62.95,1,1,0,0,0,112.9,11.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({regX:62.7,regY:77.8,rotation:-29.9994,x:30.65,y:145.25},0).wait(1).to({rotation:-59.9988,x:73.2,y:139.4},0).wait(1).to({rotation:-89.9982,x:107.05,y:113.05},0).wait(1).to({rotation:-67.4986,x:82.95,y:134.5},0).wait(1).to({rotation:-44.9991,x:52.3,y:145.1},0).wait(1).to({rotation:-22.4995,x:20,y:143.2},0).wait(1).to({rotation:0,x:-9.15,y:129.05},0).wait(1).to({rotation:-19.9998,x:16.5,y:142.2},0).wait(1).to({rotation:-39.9997,x:45.1,y:145.8},0).wait(1).to({rotation:-59.9995,x:73.2,y:139.4},0).wait(1).to({regX:112.9,regY:11.7,rotation:0,x:41.05,y:62.95},0).wait(1));

	// alexLeg_mc
	this.instance_2 = new lib.alexLeg_mc();
	this.instance_2.setTransform(53.6,203.25,1,0.9657,-29.9981,0,0,36.2,14.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({regX:39,regY:75.2,rotation:-9.9989,x:59.2,y:260.1},0).wait(1).to({rotation:10.0008,x:31.8,y:261.05},0).wait(1).to({rotation:30.0005,x:5.25,y:255.1},0).wait(1).to({rotation:15.0007,x:25,y:260.2},0).wait(1).to({rotation:0.001,x:45.55,y:261.45},0).wait(1).to({rotation:-14.9988,x:65.95,y:258.75},0).wait(1).to({rotation:-29.9986,x:85.05,y:252.3},0).wait(1).to({rotation:-9.9989,x:59.2,y:260.1},0).wait(1).to({rotation:10.0008,x:31.8,y:261.05},0).wait(1).to({rotation:30.0005,x:5.25,y:255.1},0).wait(1).to({regY:14.9,rotation:0,x:45.85,y:205.35},0).wait(1));

	// alexBody_mc
	this.instance_3 = new lib.alexBody_mc();
	this.instance_3.setTransform(75.2,116,1,1,0,0,0,75.2,116);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1).to({scaleY:0.9921},0).wait(1).to({scaleY:0.9843,y:115.95},0).wait(1).to({scaleY:0.9764},0).wait(1).to({scaleY:0.9685},0).wait(1).to({scaleY:0.9646,y:116},0).wait(1).to({scaleY:0.9606},0).wait(1).to({scaleY:0.9566,y:115.95},0).wait(1).to({scaleY:0.9526},0).wait(3).to({scaleY:1,y:116},0).wait(1));

	// alexLeg_mc
	this.instance_4 = new lib.alexLeg_mc();
	this.instance_4.setTransform(97.25,187.5,1,1,44.9981,0,0,39,9.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1).to({regY:75.2,rotation:17.6779,x:77.15,y:250.35},0).wait(1).to({rotation:-9.6429,x:108.3,y:252.5},0).wait(1).to({rotation:-36.9637,x:136.9,y:240.15},0).wait(1).to({rotation:-16.4731,x:115.95,y:250.7},0).wait(1).to({rotation:4.0175,x:92.65,y:253.3},0).wait(1).to({rotation:24.5081,x:69.85,y:247.5},0).wait(1).to({rotation:44.9987,x:50.6,y:234.15},0).wait(1).to({rotation:17.6779,x:77.15,y:250.35},0).wait(1).to({rotation:-9.6429,x:108.3,y:252.5},0).wait(1).to({rotation:-36.9637,x:136.9,y:240.15},0).wait(1).to({regY:9.1,rotation:0,x:100.8,y:189.2},0).wait(1));

	// alexArm_mc
	this.instance_5 = new lib.alexArm_mc();
	this.instance_5.setTransform(104.75,63.15,1,1,-74.9995,0,0,110.4,14.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1).to({regX:62.7,regY:77.8,rotation:-44.9986,x:115.7,y:141.55},0).wait(1).to({rotation:-14.9986,x:75.1,y:136.55},0).wait(1).to({rotation:15.0014,x:42.25,y:111.95},0).wait(1).to({rotation:-7.4986,x:65.75,y:132.1},0).wait(1).to({rotation:-29.9986,x:95.05,y:141.8},0).wait(1).to({rotation:-52.4986,x:125.8,y:139.45},0).wait(1).to({rotation:-74.9986,x:153.45,y:125.6},0).wait(1).to({rotation:-44.9986,x:115.7,y:141.55},0).wait(1).to({rotation:-14.9986,x:75.1,y:136.55},0).wait(1).to({rotation:15.0014,x:42.25,y:111.95},0).wait(1).to({regX:111,regY:14.7,rotation:-74.9987,x:104.75,y:63.2},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-74.3,-156.5,322.3,495.2);


// stage content:
(lib.barnettaaron_LATE_728_1302191_barnett_lab04 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_6
	this.instance = new lib.text_mc();
	this.instance.setTransform(1434.65,522,1.2811,1.2811,0,0,0,252.7,52.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// text
	this.text = new cjs.Text("Introducing the misanthropic protagonist:", "51px 'Sitka Text'", "#FFFFFF");
	this.text.textAlign = "center";
	this.text.lineHeight = 76;
	this.text.lineWidth = 1100;
	this.text.parent = this;
	this.text.setTransform(969.1,342.45);

	this.text_1 = new cjs.Text("Shadows of Ruined Faith", "96px 'Arial'", "#FFFFFF");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 109;
	this.text_1.lineWidth = 1071;
	this.text_1.parent = this;
	this.text_1.setTransform(980.3,41.55,1.4635,1.4635);
	this.text_1.shadow = new cjs.Shadow("rgba(0,0,0,1)",3,3,4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.text_1},{t:this.text}]}).wait(1));

	// alex
	this.instance_1 = new lib.alex_mc();
	this.instance_1.setTransform(988.2,724.85,1,1,0,0,0,75.2,116);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// lines
	this.instance_2 = new lib.roadLines_mc();
	this.instance_2.setTransform(960.55,925.5,1,1,0,0,0,1078.5,7.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// road
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#666666").s().p("EijpActMAAAg5YMFHTAAAMAAAA5Yg");
	this.shape.setTransform(991.725,918.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-1199.6,575.6,5272.7,526.4);
// library properties:
lib.properties = {
	id: '8188F5A87D5A074FBCF5BE232C75F8AD',
	width: 1920,
	height: 1080,
	fps: 12,
	color: "#21213D",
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
an.compositions['8188F5A87D5A074FBCF5BE232C75F8AD'] = {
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