async function __qbjs_run() {
async function __qblib_lib_lang_system_bas() {
/* global constants: */ 
/* shared variables: */ 
/* static method variables: */ 
async function main() {

/* implicit variables: */ 
/* implicit variables: */ 
} await main();

async function func_Await(fn/*SINGLE*/,thisArg/*SINGLE*/) {
if (QB.halted()) { return; }; 
var Await = null;
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
    return await fn.apply(thisArg, Array.prototype.slice.call(arguments, 2));
//-------- END JS native code block --------
return Await;
}
async function sub_Await(fn/*SINGLE*/,thisArg/*SINGLE*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
    await fn.apply(thisArg, Array.prototype.slice.call(arguments, 2));
//-------- END JS native code block --------
}
async function func_Call(fn/*SINGLE*/,thisArg/*SINGLE*/) {
if (QB.halted()) { return; }; 
var Call = null;
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
    return fn.apply(thisArg, Array.prototype.slice.call(arguments, 2));
//-------- END JS native code block --------
return Call;
}
async function sub_Call(fn/*SINGLE*/,thisArg/*SINGLE*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
    fn.apply(thisArg, Array.prototype.slice.call(arguments, 2));
//-------- END JS native code block --------
}
async function func_Construct(className/*SINGLE*/,thisArg/*SINGLE*/) {
if (QB.halted()) { return; }; 
var Construct = null;
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
    if (thisArg == undefined) { thisArg = globalThis; }
    return Reflect.construct(thisArg[className], Array.prototype.slice.call(arguments, 2));
//-------- END JS native code block --------
return Construct;
}
async function func_TypeOf(o/*SINGLE*/) {
if (QB.halted()) { return; }; 
var TypeOf = null;
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
    return typeof o;
//-------- END JS native code block --------
return TypeOf;
}
async function func_IsRunning() {
if (QB.halted()) { return; }; 
var IsRunning = null;
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
    return QB.toBoolean(QB.running());
//-------- END JS native code block --------
return IsRunning;
}
async function sub_SetTimeout(fnCallback/*SUB*/,millis/*INTEGER*/) {
if (QB.halted()) { return; }; millis = Math.round(millis); 
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
        setTimeout(fnCallback, millis);
//-------- END JS native code block --------
}
async function func_TimeInMillis() {
if (QB.halted()) { return; }; 
var TimeInMillis = null;
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
    return Date.now();
//-------- END JS native code block --------
return TimeInMillis;
}
async function func_ToInteger(value/*SINGLE*/) {
if (QB.halted()) { return; }; 
var ToInteger = null;
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
    var result = parseInt(value);
    if (isNaN(result)) {
        result = 0;
    }
    return result;
//-------- END JS native code block --------
return ToInteger;
}
async function func_ToFloat(value/*SINGLE*/) {
if (QB.halted()) { return; }; 
var ToFloat = null;
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
    var result = parseFloat(value);
    if (isNaN(result)) {
        result = 0;
    }
    return result;
//-------- END JS native code block --------
return ToFloat;
}
async function func_ToBoolean(value/*SINGLE*/) {
if (QB.halted()) { return; }; 
var ToBoolean = null;
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
    return value ? -1 : 0;
//-------- END JS native code block --------
return ToBoolean;
}
async function func_ToString(value/*SINGLE*/) {
if (QB.halted()) { return; }; 
var ToString = null;
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
    return `${value}`;
//-------- END JS native code block --------
return ToString;
}
return {
sub_Await: sub_Await,
func_Await: func_Await,
sub_Call: sub_Call,
func_Call: func_Call,
func_Construct: func_Construct,
func_IsRunning: func_IsRunning,
sub_SetTimeout: sub_SetTimeout,
func_TypeOf: func_TypeOf,
func_TimeInMillis: func_TimeInMillis,
func_ToFloat: func_ToFloat,
func_ToInteger: func_ToInteger,
func_ToBoolean: func_ToBoolean,
func_ToString: func_ToString,
};
}
async function __qblib_lib_lang_array_bas() {
/* global constants: */ 
/* shared variables: */ 
/* static method variables: */ 
async function main() {

/* implicit variables: */ 
/* implicit variables: */ 
} await main();

async function func_At(a/*OBJECT*/,index/*INTEGER*/) {
if (QB.halted()) { return; }; index = Math.round(index); 
var At = null;
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
    return a.at(index);
//-------- END JS native code block --------
return At;
}
async function sub_Clear(a/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   a.length =  0;
}
async function func_Concat(a/*OBJECT*/) {
if (QB.halted()) { return; }; 
var Concat = null;
/* implicit variables: */ var a2 = 0;  /* SINGLE */ var a2 = QB.initArray([{l:0,u: 10}], 0);  /* SINGLE */ 
   var i = 0;  /* INTEGER */ var j = 0;  /* INTEGER */ var isArray = 0;  /* INTEGER */ 
   var ___v5334240 = 0; ___l7055475: for ( j=  1; (1 > 0) ? ( j <=  arguments.length -  1) : ( j >=  arguments.length -  1);  j+=1) { if (QB.halted()) { return; } ___v5334240++;   if (___v5334240 % 100 == 0) { await QB.autoLimit(); }
      a2 =  arguments[j];
      if ((await func_IsJSArray(  a2)) ) {
         //-------- BEGIN JS native code block --------
            a = a.concat(a2);
//-------- END JS native code block --------
      } else if ( a2._dimensions) {
         var i = 0;  /* INTEGER */ 
         var ___v2895625 = 0; ___l5795186: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  a2))) : ( i >= (QB.func_UBound(  a2)));  i+=1) { if (QB.halted()) { return; } ___v2895625++;   if (___v2895625 % 100 == 0) { await QB.autoLimit(); }
            await sub_Push(  a,   QB.arrayValue(a2, [ i]).value);
         } 
      } else {
         await sub_Push(  a,    a2);
      }
   } 
   Concat =  a;
return Concat;
}
async function func_Create() {
if (QB.halted()) { return; }; 
var Create = null;
/* implicit variables: */ var a2 = 0;  /* SINGLE */ 
   var i = 0;  /* INTEGER */ 
   var a = {};  /* OBJECT */ 
   a =  [];
   var ___v7747401 = 0; ___l3019480: for ( i=  0; (1 > 0) ? ( i <=  arguments.length - 1) : ( i >=  arguments.length - 1);  i+=1) { if (QB.halted()) { return; } ___v7747401++;   if (___v7747401 % 100 == 0) { await QB.autoLimit(); }
      a2 =  arguments[i];;
      a = (await func_Concat(  a,    a2));
   } 
   Create =  a;
return Create;
}
async function func_Every(a/*OBJECT*/,fn/*FUNCTION*/) {
if (QB.halted()) { return; }; 
var Every = null;
/* implicit variables: */ 
   fn = (await func_PrepareCallback(  fn));
   //-------- BEGIN JS native code block --------
    return QB.toBoolean(a.every(fn));    
//-------- END JS native code block --------
return Every;
}
async function func_Fill(a/*OBJECT*/,value/*SINGLE*/,start/*SINGLE*/,end/*SINGLE*/) {
if (QB.halted()) { return; }; 
var Fill = null;
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
    return a.fill(value, start, end);
//-------- END JS native code block --------
return Fill;
}
async function func_Filter(a/*OBJECT*/,fn/*FUNCTION*/) {
if (QB.halted()) { return; }; 
var Filter = null;
/* implicit variables: */ 
   fn = (await func_PrepareCallback(  fn));
   //-------- BEGIN JS native code block --------
    return a.filter(fn);
//-------- END JS native code block --------
return Filter;
}
async function func_IndexOf(a/*OBJECT*/,searchElement/*SINGLE*/,fromIndex/*SINGLE*/) {
if (QB.halted()) { return; }; 
var IndexOf = null;
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
    return a.indexOf(searchElement, fromIndex);
//-------- END JS native code block --------
return IndexOf;
}
async function func_IsJSArray(a/*SINGLE*/) {
if (QB.halted()) { return; }; 
var IsJSArray = null;
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
    return QB.toBoolean(Array.isArray(a));
//-------- END JS native code block --------
return IsJSArray;
}
async function func_IsQBArray(a/*SINGLE*/) {
if (QB.halted()) { return; }; 
var IsQBArray = null;
/* implicit variables: */ 
   var result = 0;  /* INTEGER */ 
   if ( a._dimensions) {
      result = Math.round(  -  1 );
   }
   IsQBArray =  result;
return IsQBArray;
}
async function sub_Insert(a/*OBJECT*/,index/*INTEGER*/) {
if (QB.halted()) { return; }; index = Math.round(index); 
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
    var values = Array.from(arguments).slice(2);
    a.splice(index, 0, values);
//-------- END JS native code block --------
}
async function func_Item(a/*OBJECT*/,index/*INTEGER*/) {
if (QB.halted()) { return; }; index = Math.round(index); 
var Item = null;
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
    return a[index];
//-------- END JS native code block --------
return Item;
}
async function func_Join(a/*OBJECT*/,separator/*SINGLE*/) {
if (QB.halted()) { return; }; 
var Join = null;
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
    return a.join(separator);
//-------- END JS native code block --------
return Join;
}
async function func_LastIndexOf(a/*OBJECT*/,searchElement/*SINGLE*/,fromIndex/*SINGLE*/) {
if (QB.halted()) { return; }; 
var LastIndexOf = null;
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
    if (fromIndex == undefined) { fromIndex = a.length; }
    return a.lastIndexOf(searchElement, fromIndex);
//-------- END JS native code block --------
return LastIndexOf;
}
async function func_Length(a/*OBJECT*/) {
if (QB.halted()) { return; }; 
var Length = null;
/* implicit variables: */ 
   Length =  0;
   if ( a.length) {
      Length =  a.length;
   }
return Length;
}
async function func_Pop(a/*OBJECT*/) {
if (QB.halted()) { return; }; 
var Pop = null;
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
    return a.pop();
//-------- END JS native code block --------
return Pop;
}
async function sub_Push(a/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   var ___v7607236 = 0; ___l140176: for ( i=  1; (1 > 0) ? ( i <=  arguments.length -  1) : ( i >=  arguments.length -  1);  i+=1) { if (QB.halted()) { return; } ___v7607236++;   if (___v7607236 % 100 == 0) { await QB.autoLimit(); }
      //-------- BEGIN JS native code block --------
        a.push(arguments[i]);
//-------- END JS native code block --------
   } 
}
async function func_Reduce(a/*OBJECT*/,fn/*FUNCTION*/,initialValue/*SINGLE*/) {
if (QB.halted()) { return; }; 
var Reduce = null;
/* implicit variables: */ 
   fn = (await func_PrepareCallback(  fn));
   //-------- BEGIN JS native code block --------
    if (initialValue == undefined) { 
        return a.reduce(fn);
    }
    else {
        return a.reduce(fn, initialValue);
    }
//-------- END JS native code block --------
return Reduce;
}
async function func_ReduceRight(a/*OBJECT*/,fn/*FUNCTION*/,initialValue/*SINGLE*/) {
if (QB.halted()) { return; }; 
var ReduceRight = null;
/* implicit variables: */ 
   fn = (await func_PrepareCallback(  fn));
   //-------- BEGIN JS native code block --------
    if (initialValue == undefined) { 
        return a.reduceRight(fn);
    }
    else {
        return a.reduceRight(fn, initialValue);
    }
//-------- END JS native code block --------
return ReduceRight;
}
async function sub_Remove(a/*OBJECT*/,start/*SINGLE*/,deleteCount/*SINGLE*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   if ( deleteCount ==   undefined) {
      deleteCount =  1;
   }
   //-------- BEGIN JS native code block --------
    a.splice(start, deleteCount);
//-------- END JS native code block --------
}
async function sub_Reverse(a/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
    a.reverse();
//-------- END JS native code block --------
}
async function func_Shift(a/*OBJECT*/) {
if (QB.halted()) { return; }; 
var Shift = null;
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
    return a.shift();
//-------- END JS native code block --------
return Shift;
}
async function func_Slice(a/*SINGLE*/,start/*SINGLE*/,end/*SINGLE*/) {
if (QB.halted()) { return; }; 
var Slice = null;
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
    return a.slice(start, end);
//-------- END JS native code block --------
return Slice;
}
async function sub_Sort(a/*OBJECT*/,sortFn/*FUNCTION*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   if ( sortFn !=   undefined) {
      sortFn = (await func_PrepareCallback(  sortFn));
   }
   //-------- BEGIN JS native code block --------
    a.sort(sortFn);
//-------- END JS native code block --------
}
async function sub_Splice(a/*OBJECT*/,index/*INTEGER*/,deleteCount/*SINGLE*/) {
if (QB.halted()) { return; }; index = Math.round(index); 
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
    var values = Array.from(arguments).slice(3);
    a.splice(index, deleteCount, values);
//-------- END JS native code block --------
}
async function sub_Unshift(a/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   var ___v7090379 = 0; ___l8144900: for ( i=  arguments.length -  1; ( - 1 > 0) ? ( i <=  1) : ( i >=  1);  i+= - 1) { if (QB.halted()) { return; } ___v7090379++;   if (___v7090379 % 100 == 0) { await QB.autoLimit(); }
      //-------- BEGIN JS native code block --------
        a.unshift(arguments[i]);
//-------- END JS native code block --------
   } 
}
async function func_ToQBArray(a/*OBJECT*/) {
if (QB.halted()) { return; }; 
var ToQBArray = null;
/* implicit variables: */ 
   var qbArray = QB.initArray([{l:0,u: a.length}], 0);  /* SINGLE */ 
   var i = 0;  /* INTEGER */ 
   var ___v4140327 = 0; ___l453528: for ( i=  1; (1 > 0) ? ( i <=  a.length) : ( i >=  a.length);  i+=1) { if (QB.halted()) { return; } ___v4140327++;   if (___v4140327 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(qbArray, [ i]).value =  a[i - 1];
   } 
   ToQBArray =  qbArray;
return ToQBArray;
}
async function func_PrepareCallback(fn/*FUNCTION*/) {
if (QB.halted()) { return; }; 
var PrepareCallback = null;
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
    var fs = fn.toString();
    var pstart = fs.indexOf("(")
    var pend = fs.indexOf(")")
    var paramstr = fs.substring(pstart+1, pend-1);
    var params = paramstr.split(",");
    for (var i=0; i < params.length; i++) {
        var idx = params[i].indexOf("/");
        params[i] = params[i].substring(0, idx);
    }
    var bstart = fs.indexOf("{");
    var bend = fs.lastIndexOf("}");
    var body = fs.substring(bstart+1, bend-1);
    if      (params.length == 1) { return new Function(params[0], body); }
    else if (params.length == 2) { return new Function(params[0], params[1], body); }
    else if (params.length == 3) { return new Function(params[0], params[1], params[2], body); }
    else if (params.length == 4) { return new Function(params[0], params[1], params[2], params[3], body); }
//-------- END JS native code block --------
return PrepareCallback;
}
return {
func_At: func_At,
sub_Clear: sub_Clear,
func_Concat: func_Concat,
func_Create: func_Create,
func_Every: func_Every,
func_Fill: func_Fill,
func_Filter: func_Filter,
func_IndexOf: func_IndexOf,
sub_Insert: sub_Insert,
func_Item: func_Item,
func_IsJSArray: func_IsJSArray,
func_IsQBArray: func_IsQBArray,
func_Join: func_Join,
func_LastIndexOf: func_LastIndexOf,
func_Length: func_Length,
func_Pop: func_Pop,
sub_Add: sub_Push,
sub_Push: sub_Push,
func_Reduce: func_Reduce,
func_ReduceRight: func_ReduceRight,
sub_Remove: sub_Remove,
sub_Reverse: sub_Reverse,
func_Shift: func_Shift,
func_Slice: func_Slice,
sub_Sort: sub_Sort,
sub_Splice: sub_Splice,
sub_Unshift: sub_Unshift,
func_ToQBArray: func_ToQBArray,
};
}
async function __qblib_lib_web_dom_bas() {
var SYS = await __qblib_lib_lang_system_bas();
var JSArray = await __qblib_lib_lang_array_bas();
/* global constants: */ 
/* shared variables: */ 
/* static method variables: */ 
async function main() {

/* implicit variables: */ 
   var e = {};  /* OBJECT */ 
   if ( QB._domElements) {
      e = (await JSArray.func_Pop(  QB._domElements));
      var ___v7904800 = 0; ___l8626193: while ( e) { if (QB.halted()) { return; }___v7904800++;   if (___v7904800 % 100 == 0) { await QB.autoLimit(); }
         await sub_Remove(  e);
         e = (await JSArray.func_Pop(  QB._domElements));
      }
   } else {
      QB._domElements = await JSArray.func_Create();
   }
   if ( QB._domEvents) {
      e = (await JSArray.func_Pop(  QB._domEvents));
      var ___v9619532 = 0; ___l3735362: while ( e) { if (QB.halted()) { return; }___v9619532++;   if (___v9619532 % 100 == 0) { await QB.autoLimit(); }
         await SYS.sub_Call(  e.target.removeEventListener,    e.target,    e.eventType,    e.callbackFn);
         e = (await JSArray.func_Pop(  QB._domEvents));
      }
   } else {
      QB._domEvents = await JSArray.func_Create();
   }
/* implicit variables: */ 
} await main();

async function sub_Alert(text/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   await SYS.sub_Call(  window.alert, undefined,    text);
}
async function func_Confirm(text/*STRING*/) {
if (QB.halted()) { return; }; 
var Confirm = null;
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
        Confirm = QB.toBoolean(confirm(text));
//-------- END JS native code block --------
return Confirm;
}
async function sub_Add(e/*OBJECT*/,parent/*OBJECT*/,beforeElement/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   if ((await SYS.func_TypeOf(  e))  ==  "string" ) {
      e = (await SYS.func_Call(  document.getElementById,   await func_Document(),    e));
   }
   if ( parent ==   undefined ||  parent ==  "" ) {
      parent = await func_Container();
   }
   if ((await SYS.func_TypeOf(  parent))  ==  "string" ) {
      parent = (await SYS.func_Call(  document.getElementById,   await func_Document(),    parent));
   }
   if ( beforeElement ==  "" ) {
      beforeElement =  undefined;
   }
   if ((await SYS.func_TypeOf(  beforeElement))  ==  "string" ) {
      beforeElement = (await SYS.func_Call(  document.getElementById,   await func_Document(),    beforeElement));
   }
   await SYS.sub_Call(  parent.insertBefore,    parent,    e,    beforeElement);
}
async function func_Create(etype/*STRING*/,parent/*OBJECT*/,content/*STRING*/,eid/*STRING*/,beforeElement/*OBJECT*/) {
if (QB.halted()) { return; }; 
var Create = null;
/* implicit variables: */ 
   var e = {};  /* OBJECT */ 
   e = (await SYS.func_Call(  document.createElement,   await func_Document(),    etype));
   if ( eid !=   undefined &&  eid !=  "" ) {
      e.id =  eid;
   }
   e.className = "qbjs";
   if ( content !=   undefined) {
      if ( e.value !=   undefined) {
         e.value =  content;
      }
      if ( e.innerHTML !=   undefined) {
         e.innerHTML =  content;
      }
   }
   await SYS.sub_Call(  QB._domElements.push,    QB._domElements,    e);
   await sub_Add(  e,    parent,    beforeElement);
   Create =  e;
return Create;
}
async function sub_Create(etype/*STRING*/,parent/*OBJECT*/,content/*STRING*/,eid/*STRING*/,beforeElement/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var e = {};  /* OBJECT */ 
   e = (await func_Create(  etype,    parent,    content,    eid,    beforeElement));
}
async function sub_Event(target/*OBJECT*/,eventType/*STRING*/,callbackFn/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
        if (typeof target == "string") {
            target = document.getElementById(target);
        }
        var callbackWrapper = async function(event) {
            var result = await callbackFn(event);
            if (result == false) {
                event.preventDefault();
            }
            return result;
        }
        target.addEventListener(eventType, callbackWrapper);
        QB._domEvents.push({ target: target, eventType: eventType, callbackFn: callbackWrapper});
//-------- END JS native code block --------
}
async function func_Container() {
if (QB.halted()) { return; }; 
var Container = null;
/* implicit variables: */ 
   Container = (await func_Get( "gx-container"));
return Container;
}
async function func_Window() {
if (QB.halted()) { return; }; 
var Window = null;
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
        return window;
//-------- END JS native code block --------
return Window;
}
async function func_Document() {
if (QB.halted()) { return; }; 
var Document = null;
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
        return document;
//-------- END JS native code block --------
return Document;
}
async function func_Get(eid/*STRING*/) {
if (QB.halted()) { return; }; 
var Get = null;
/* implicit variables: */ 
   Get = (await SYS.func_Call(  document.getElementById,   await func_Document(),    eid));
return Get;
}
async function func_GetAttribute(e/*OBJECT*/,attributeName/*STRING*/) {
if (QB.halted()) { return; }; 
var GetAttribute = null;
/* implicit variables: */ 
   if ((await SYS.func_TypeOf(  e))  ==  "string" ) {
      e = (await SYS.func_Call(  document.getElementById,   await func_Document(),    e));
   }
   GetAttribute = (await SYS.func_Call(  e.getAttribute,    e,    attributeName));
return GetAttribute;
}
async function sub_SetAttribute(e/*OBJECT*/,attributeName/*STRING*/,attributeValue/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   if ((await SYS.func_TypeOf(  e))  ==  "string" ) {
      e = (await SYS.func_Call(  document.getElementById,   await func_Document(),    e));
   }
   await SYS.sub_Call(  e.setAttribute,    e,    attributeName,    attributeValue);
}
async function func_GetAttributeNames(e/*OBJECT*/) {
if (QB.halted()) { return; }; 
var GetAttributeNames = null;
/* implicit variables: */ 
   if ((await SYS.func_TypeOf(  e))  ==  "string" ) {
      e = (await SYS.func_Call(  document.getElementById,   await func_Document(),    e));
   }
   GetAttributeNames = (await JSArray.func_ToQBArray( (await SYS.func_Call(  e.getAttributeNames,    e))));
return GetAttributeNames;
}
async function func_GetElementsByClassName(className/*STRING*/,e/*OBJECT*/) {
if (QB.halted()) { return; }; 
var GetElementsByClassName = null;
/* implicit variables: */ 
   if ( e ==   undefined) {
      e = await func_Document();
   } else if ((await SYS.func_TypeOf(  e))  ==  "string" ) {
      e = (await SYS.func_Call(  document.getElementById,   await func_Document(),    e));
   }
   var elements = {};  /* OBJECT */ 
   elements = (await SYS.func_Call(  e.getElementsByClassName,    e,    className));
   GetElementsByClassName = (await JSArray.func_ToQBArray(  elements));
return GetElementsByClassName;
}
async function func_GetImage(imageId/*INTEGER*/) {
if (QB.halted()) { return; }; imageId = Math.round(imageId); 
var GetImage = null;
/* implicit variables: */ 
   //-------- BEGIN JS native code block --------
        GetImage = QB.getImage(imageId);
//-------- END JS native code block --------
return GetImage;
}
async function sub_Remove(e/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   if ((await SYS.func_TypeOf(  e))  ==  "string" ) {
      e = (await SYS.func_Call(  document.getElementById,   await func_Document(),    e));
   }
   await SYS.sub_Call(  e.remove,    e);
}
async function func_Prompt(text/*STRING*/,defaultValue/*STRING*/) {
if (QB.halted()) { return; }; 
var Prompt = null;
/* implicit variables: */ 
   var result = '';  /* STRING */ 
   result = (await SYS.func_Call(  window.prompt, undefined,    text,    defaultValue));
   if (! result) {
      result = "";
   }
   Prompt =  result;
return Prompt;
}
async function sub_DialogClose(element/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   await SYS.sub_Call(  element.close,    element);
}
async function sub_DialogShowModal(element/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   await SYS.sub_Call(  element.showModal,    element);
}
async function sub_DialogShow(element/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   await SYS.sub_Call(  element.show,    element);
}
async function sub_Focus(element/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   await SYS.sub_Call(  element.focus,    element);
}
async function func_HasFocus(element/*OBJECT*/) {
if (QB.halted()) { return; }; 
var HasFocus = null;
/* implicit variables: */ 
   HasFocus = (await SYS.func_ToBoolean(  document.activeElement ==   element));
return HasFocus;
}
async function sub_SelectAll(element/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   await SYS.sub_Call(  element.select,    element);
}
async function sub_RequestFullscreen(element/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   await SYS.sub_Call(  element.requestFullscreen,    element);
}
async function sub_StopPropagation(e/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   await SYS.sub_Call(  e.stopPropagation,    e);
}
async function sub_RequestAnimationFrame(fnCallback/*SUB*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   await SYS.sub_Call(  window.requestAnimationFrame, undefined,    fnCallback);
}
return {
sub_Add: sub_Add,
sub_Alert: sub_Alert,
func_Confirm: func_Confirm,
sub_Create: sub_Create,
func_Create: func_Create,
sub_Event: sub_Event,
func_Container: func_Container,
func_Get: func_Get,
func_GetImage: func_GetImage,
sub_Remove: sub_Remove,
func_GetAttribute: func_GetAttribute,
sub_SetAttribute: sub_SetAttribute,
func_GetAttributeNames: func_GetAttributeNames,
func_GetElementsByClassName: func_GetElementsByClassName,
func_Prompt: func_Prompt,
sub_DialogClose: sub_DialogClose,
sub_DialogShowModal: sub_DialogShowModal,
sub_DialogShow: sub_DialogShow,
sub_Focus: sub_Focus,
func_HasFocus: func_HasFocus,
sub_SelectAll: sub_SelectAll,
sub_RequestFullscreen: sub_RequestFullscreen,
sub_StopPropagation: sub_StopPropagation,
sub_RequestAnimationFrame: sub_RequestAnimationFrame,
func_Document: func_Document,
func_Window: func_Window,
};
}
var Dom = await __qblib_lib_web_dom_bas();
/* global constants: */ const MAX_ROOMS  =    50; const MAX_ITEMS  =    100; const MAX_WORDS  =    20; const SCREEN_COLS  =    50; 
/* shared variables: */ var Rooms = QB.initArray([0], {title:'',desc:'',n:0,s:0,e:0,w:0}); var Items = QB.initArray([0], {itemName:'',noun:'',adj:'',desc:'',location:0,canTake:0,isContainer:0,isOpen:0,isLocked:0,unlockKeyID:0}); var CurrentCmd = {verb:'',noun1:'',adj1:'',prep:'',noun2:'',adj2:'',item1ID:0,item2ID:0,valid:0}; var TotalRooms = 0; var TotalItems = 0; var CurrentRoom = 0; var GameRunning = 0; var HtmlInput = {}; var HtmlBtn = {}; var SubmittedText = ''; var InputReady = 0; 
/* static method variables: */ 
async function main() {
QB.start(); QB.setTypeMap({ GXPOSITION:[{ name: 'x', type: 'LONG' }, { name: 'y', type: 'LONG' }], GXDEVICEINPUT:[{ name: 'deviceId', type: 'INTEGER' }, { name: 'deviceType', type: 'INTEGER' }, { name: 'inputType', type: 'INTEGER' }, { name: 'inputId', type: 'INTEGER' }, { name: 'inputValue', type: 'INTEGER' }], FETCHRESPONSE:[{ name: 'ok', type: 'INTEGER' }, { name: 'status', type: 'INTEGER' }, { name: 'statusText', type: 'STRING' }, { name: 'text', type: 'STRING' }], ROOMTYPE:[{ name: 'title', type: 'STRING' }, { name: 'desc', type: 'STRING' }, { name: 'n', type: 'INTEGER' }, { name: 's', type: 'INTEGER' }, { name: 'e', type: 'INTEGER' }, { name: 'w', type: 'INTEGER' }], ITEMTYPE:[{ name: 'itemName', type: 'STRING' }, { name: 'noun', type: 'STRING' }, { name: 'adj', type: 'STRING' }, { name: 'desc', type: 'STRING' }, { name: 'location', type: 'INTEGER' }, { name: 'canTake', type: 'INTEGER' }, { name: 'isContainer', type: 'INTEGER' }, { name: 'isOpen', type: 'INTEGER' }, { name: 'isLocked', type: 'INTEGER' }, { name: 'unlockKeyID', type: 'INTEGER' }], PARSEDCMDTYPE:[{ name: 'verb', type: 'STRING' }, { name: 'noun1', type: 'STRING' }, { name: 'adj1', type: 'STRING' }, { name: 'prep', type: 'STRING' }, { name: 'noun2', type: 'STRING' }, { name: 'adj2', type: 'STRING' }, { name: 'item1ID', type: 'INTEGER' }, { name: 'item2ID', type: 'INTEGER' }, { name: 'valid', type: 'INTEGER' }]});
    await GX.registerGameEvents(function(e){});
    QB.sub_Screen(0);

/* implicit variables: */ 
   QB.resizeArray(Rooms, [{l: 1,u: MAX_ROOMS}], {title:'',desc:'',n:0,s:0,e:0,w:0}, false);  /* ROOMTYPE */ 
   QB.resizeArray(Items, [{l: 1,u: MAX_ITEMS}], {itemName:'',noun:'',adj:'',desc:'',location:0,canTake:0,isContainer:0,isOpen:0,isLocked:0,unlockKeyID:0}, false);  /* ITEMTYPE */ 
   CurrentCmd = {verb:'',noun1:'',adj1:'',prep:'',noun2:'',adj2:'',item1ID:0,item2ID:0,valid:0};  /* PARSEDCMDTYPE */ 
   TotalRooms = 0;  /* INTEGER */ 
   TotalItems = 0;  /* INTEGER */ 
   CurrentRoom = 0;  /* INTEGER */ 
   GameRunning = 0;  /* INTEGER */ 
   HtmlInput = {};  /* OBJECT */ 
   HtmlBtn = {};  /* OBJECT */ 
   SubmittedText = '';  /* STRING */ 
   InputReady = 0;  /* INTEGER */ 
   await sub_InitWorld();
   QB.sub_Screen(  0);
   // Width SCREEN_COLS, 25
   QB.sub_Color(  7,    0);
   QB.sub_Cls(undefined, undefined);
   await sub_SetupMobileUI();
   await QB.sub_Print(["=========================================="]);
   await QB.sub_Print(["  CROSS-PLATFORM BASIC ADVENTURE ENGINE"]);
   await QB.sub_Print(["=========================================="]);
   await sub_PrintWrapped( "Type HELP for commands.");
   await QB.sub_Print([""]);
   await sub_LookRoom();
   var ___v9495566 = 0; ___l562369: while ( GameRunning ==   1) { if (QB.halted()) { return; }___v9495566++;   if (___v9495566 % 100 == 0) { await QB.autoLimit(); }
      var rawInput = '';  /* STRING */ 
      await QB.sub_Print([""]);
      rawInput = (await func_GetPlayerInput( "> "));
      rawInput = (QB.func_LTrim( (QB.func_RTrim(  rawInput))));
      if ((QB.func_Len(  rawInput))  > 0) {
         await sub_ParseCommand(  rawInput);
         if ( CurrentCmd.valid ==   1) {
            await sub_ExecuteCommand();
         }
      }
   }
   await QB.sub_Print([""]);
   await QB.sub_Print(["Thanks for playing!"]);
   QB.halt(); return;
/* implicit variables: */ 
/* implicit variables: */ 
QB.end();
} await main();

async function sub_SetupMobileUI() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var bar = {};  /* OBJECT */ 
   bar = (await Dom.func_Create( "div"));
   bar.style.position = "fixed";
   bar.style.left = "0";
   bar.style.right = "0";
   bar.style.bottom = "0";
   bar.style.zIndex = "9999";
   bar.style.display = "flex";
   bar.style.gap = "8px";
   bar.style.padding = "10px";
   bar.style.backgroundColor = "#111111";
   bar.style.borderTop = "1px solid #444";
   bar.style.pointerEvents = "auto";
   HtmlInput = (await Dom.func_Create( "input" ,    bar));
   HtmlInput.type = "text";
   HtmlInput.placeholder = "Tap here to type command...";
   HtmlInput.autocomplete = "off";
   HtmlInput.autocapitalize = "none";
   HtmlInput.style.flex = "1";
   HtmlInput.style.fontSize = "16px";
   HtmlInput.style.padding = "10px";
   HtmlInput.style.borderRadius = "6px";
   HtmlInput.style.border = "1px solid #777";
   HtmlInput.style.backgroundColor = "#222222";
   HtmlInput.style.color = "#ffffff";
   HtmlInput.style.userSelect = "text";
   HtmlInput.style.webkitUserSelect = "text";
   HtmlBtn = (await Dom.func_Create( "button" ,    bar,   "Send"));
   HtmlBtn.style.fontSize = "16px";
   HtmlBtn.style.padding = "10px 18px";
   HtmlBtn.style.borderRadius = "6px";
   HtmlBtn.style.border = "none";
   HtmlBtn.style.backgroundColor = "#2e7d32";
   HtmlBtn.style.color = "#ffffff";
   HtmlBtn.style.fontWeight = "bold";
   await Dom.sub_Event(  HtmlInput,   "touchstart" ,    sub_OnMobileTap);
   await Dom.sub_Event(  HtmlInput,   "click" ,    sub_OnMobileTap);
   await Dom.sub_Event(  HtmlBtn,   "click" ,    sub_OnMobileSubmit);
   await Dom.sub_Event(  HtmlInput,   "keydown" ,    sub_OnMobileKeyDown);
}
async function sub_OnMobileTap(event/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   // HtmlInput.focus
}
async function sub_OnMobileSubmit(event/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   if ((QB.func_Len( (QB.func_LTrim( (QB.func_RTrim(  HtmlInput.value))))))  > 0) {
      SubmittedText =  HtmlInput.value;
      HtmlInput.value = "";
      InputReady = Math.round(  1 );
   }
}
async function sub_OnMobileKeyDown(event/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   if ( event.key ==  "Enter" ) {
      await sub_OnMobileSubmit(  event);
   }
}
async function func_GetPlayerInput(promptText/*STRING*/) {
if (QB.halted()) { return; }; 
var GetPlayerInput = null;
/* implicit variables: */ 
   await QB.sub_Print([ promptText,QB.PREVENT_NEWLINE]);
   InputReady = Math.round(  0 );
   SubmittedText = "";
   var ___v5248684 = 0; ___l3640187: while ( InputReady ==   0) { if (QB.halted()) { return; }___v5248684++;   if (___v5248684 % 100 == 0) { await QB.autoLimit(); }
      await QB.sub__Limit(  30);
   }
   await QB.sub_Print([ SubmittedText]);
   GetPlayerInput =  SubmittedText;
return GetPlayerInput;
}
async function sub_InitWorld() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   GameRunning = Math.round(  1 );
   CurrentRoom = Math.round(  1 );
   TotalRooms = Math.round(  2 );
   TotalItems = Math.round(  3 );
   QB.arrayValue(Rooms, [ 1]).value .title = "Dusty Entrance Hall";
   QB.arrayValue(Rooms, [ 1]).value .desc = "A dimly lit foyer with cracked marble tiles and cobwebs clinging to the chandelier. A heavy oak door leads NORTH into an old study.";
   QB.arrayValue(Rooms, [ 1]).value .n = Math.round(  2 );
   QB.arrayValue(Rooms, [ 1]).value .s = Math.round(  0 );
   QB.arrayValue(Rooms, [ 1]).value .e = Math.round(  0 );
   QB.arrayValue(Rooms, [ 1]).value .w = Math.round(  0 );
   QB.arrayValue(Rooms, [ 2]).value .title = "Abandoned Study";
   QB.arrayValue(Rooms, [ 2]).value .desc = "Towering bookshelves packed with rotting leather volumes line the walls. A narrow passage leads SOUTH back to the entrance hall.";
   QB.arrayValue(Rooms, [ 2]).value .n = Math.round(  0 );
   QB.arrayValue(Rooms, [ 2]).value .s = Math.round(  1 );
   QB.arrayValue(Rooms, [ 2]).value .e = Math.round(  0 );
   QB.arrayValue(Rooms, [ 2]).value .w = Math.round(  0 );
   QB.arrayValue(Items, [ 1]).value .itemName = "small brass key";
   QB.arrayValue(Items, [ 1]).value .noun = "KEY";
   QB.arrayValue(Items, [ 1]).value .adj = "BRASS";
   QB.arrayValue(Items, [ 1]).value .desc = "A tarnished brass key with intricate, delicate teeth.";
   QB.arrayValue(Items, [ 1]).value .location = Math.round(  1 );
   QB.arrayValue(Items, [ 1]).value .canTake = Math.round(  1 );
   QB.arrayValue(Items, [ 2]).value .itemName = "heavy iron key";
   QB.arrayValue(Items, [ 2]).value .noun = "KEY";
   QB.arrayValue(Items, [ 2]).value .adj = "IRON";
   QB.arrayValue(Items, [ 2]).value .desc = "A cold, heavy iron key pitted with age and rust.";
   QB.arrayValue(Items, [ 2]).value .location = Math.round(  1 );
   QB.arrayValue(Items, [ 2]).value .canTake = Math.round(  1 );
   QB.arrayValue(Items, [ 3]).value .itemName = "wooden chest";
   QB.arrayValue(Items, [ 3]).value .noun = "CHEST";
   QB.arrayValue(Items, [ 3]).value .adj = "WOODEN";
   QB.arrayValue(Items, [ 3]).value .desc = "A sturdy oak chest reinforced with tarnished brass bands and a heavy lock.";
   QB.arrayValue(Items, [ 3]).value .location = Math.round(  2 );
   QB.arrayValue(Items, [ 3]).value .canTake = Math.round(  0 );
   QB.arrayValue(Items, [ 3]).value .isContainer = Math.round(  1 );
   QB.arrayValue(Items, [ 3]).value .isOpen = Math.round(  0 );
   QB.arrayValue(Items, [ 3]).value .isLocked = Math.round(  1 );
   QB.arrayValue(Items, [ 3]).value .unlockKeyID = Math.round(  1 );
}
async function sub_ParseCommand(rawText/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var tokens = QB.initArray([{l: 1,u: MAX_WORDS}], '');  /* STRING */ 
   var tokenCount = 0;  /* INTEGER */ 
   var cleanText = '';  /* STRING */ 
   var i = 0;  /* INTEGER */ 
   var ch = '';  /* STRING */ 
   var currentWord = '';  /* STRING */ 
   CurrentCmd.verb = "";
   CurrentCmd.noun1 = "";
   CurrentCmd.adj1 = "";
   CurrentCmd.prep = "";
   CurrentCmd.noun2 = "";
   CurrentCmd.adj2 = "";
   CurrentCmd.item1ID = Math.round(  0 );
   CurrentCmd.item2ID = Math.round(  0 );
   CurrentCmd.valid = Math.round(  0 );
   cleanText = (QB.func_UCase(  rawText))  + " ";
   tokenCount = Math.round(  0 );
   currentWord = "";
   var ___v535045 = 0; ___l7671117: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  cleanText))) : ( i >= (QB.func_Len(  cleanText)));  i+=1) { if (QB.halted()) { return; } ___v535045++;   if (___v535045 % 100 == 0) { await QB.autoLimit(); }
      ch = (QB.func_Mid(  cleanText,    i,    1));
      if ( ch ==  " "  |  ch ==  ","  |  ch ==  "." ) {
         if ((QB.func_Len(  currentWord))  > 0) {
            if ( currentWord !=  "THE"  &  currentWord !=  "A"  &  currentWord !=  "AN" ) {
               if ( tokenCount < MAX_WORDS) {
                  tokenCount = Math.round(  tokenCount +  1 );
                  QB.arrayValue(tokens, [ tokenCount]).value =  currentWord;
               }
            }
            currentWord = "";
         }
      } else {
         currentWord =  currentWord +  ch;
      }
   } 
   if ( tokenCount ==   0) {
      return;
   }
   CurrentCmd.verb = (await func_NormalizeVerb( QB.arrayValue(tokens, [ 1]).value));
   var prepIndex = 0;  /* INTEGER */ 
   prepIndex = Math.round(  0 );
   var ___v4687001 = 0; ___l5924582: for ( i=  2; (1 > 0) ? ( i <=  tokenCount) : ( i >=  tokenCount);  i+=1) { if (QB.halted()) { return; } ___v4687001++;   if (___v4687001 % 100 == 0) { await QB.autoLimit(); }
      if ((await func_IsPreposition( QB.arrayValue(tokens, [ i]).value))  ==   1) {
         prepIndex = Math.round(  i );
         CurrentCmd.prep = QB.arrayValue(tokens, [ i]).value;
         break ___l5924582;
      }
   } 
   var endObj1 = 0;  /* INTEGER */ 
   if ( prepIndex > 0) {
      endObj1 = Math.round(  prepIndex -  1 );
   } else {
      endObj1 = Math.round(  tokenCount );
   }
   if ( endObj1 ==   2) {
      CurrentCmd.noun1 = QB.arrayValue(tokens, [ 2]).value;
   } else if ( endObj1 >=  3) {
      CurrentCmd.adj1 = QB.arrayValue(tokens, [ 2]).value;
      CurrentCmd.noun1 = QB.arrayValue(tokens, [ endObj1]).value;
   }
   if ( prepIndex > 0 &  prepIndex < tokenCount) {
      var startObj2 = 0;  /* INTEGER */ 
      startObj2 = Math.round(  prepIndex +  1 );
      if ( tokenCount ==   startObj2) {
         CurrentCmd.noun2 = QB.arrayValue(tokens, [ startObj2]).value;
      } else {
         CurrentCmd.adj2 = QB.arrayValue(tokens, [ startObj2]).value;
         CurrentCmd.noun2 = QB.arrayValue(tokens, [ tokenCount]).value;
      }
   }
   if ((QB.func_Len(  CurrentCmd.noun1))  > 0) {
      CurrentCmd.item1ID = Math.round( (await func_ResolveItem(  CurrentCmd.noun1,    CurrentCmd.adj1)) );
      if ( CurrentCmd.item1ID ==   - 1) {
         await sub_PrintWrapped( "You don't see any '"  + (QB.func_LCase(  CurrentCmd.noun1))  + "' here.");
         return;
      } else if ( CurrentCmd.item1ID ==   0) {
         return;
      }
   }
   if ((QB.func_Len(  CurrentCmd.noun2))  > 0) {
      CurrentCmd.item2ID = Math.round( (await func_ResolveItem(  CurrentCmd.noun2,    CurrentCmd.adj2)) );
      if ( CurrentCmd.item2ID ==   - 1) {
         await sub_PrintWrapped( "You don't see any '"  + (QB.func_LCase(  CurrentCmd.noun2))  + "' here.");
         return;
      } else if ( CurrentCmd.item2ID ==   0) {
         return;
      }
   }
   CurrentCmd.valid = Math.round(  1 );
}
async function func_ResolveItem(targetNoun/*STRING*/,targetAdj/*STRING*/) {
if (QB.halted()) { return; }; 
var ResolveItem = null;
/* implicit variables: */ 
   var matches = QB.initArray([{l: 1,u: MAX_ITEMS}], 0);  /* INTEGER */ 
   var matchCount = 0;  /* INTEGER */ 
   var i = 0;  /* INTEGER */ 
   matchCount = Math.round(  0 );
   var ___v6226967 = 0; ___l2981654: for ( i=  1; (1 > 0) ? ( i <=  TotalItems) : ( i >=  TotalItems);  i+=1) { if (QB.halted()) { return; } ___v6226967++;   if (___v6226967 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(Items, [ i]).value .location ==   CurrentRoom | QB.arrayValue(Items, [ i]).value .location ==   0) {
         if ((QB.func_RTrim( QB.arrayValue(Items, [ i]).value .noun))  ==   targetNoun) {
            if ((QB.func_Len(  targetAdj))  ==   0 | (QB.func_RTrim( QB.arrayValue(Items, [ i]).value .adj))  ==   targetAdj) {
               matchCount = Math.round(  matchCount +  1 );
               QB.arrayValue(matches, [ matchCount]).value = Math.round(  i );
            }
         }
      }
   } 
   if ( matchCount ==   0) {
      ResolveItem = Math.round(  - 1 );
      return ResolveItem;
   } else if ( matchCount ==   1) {
      ResolveItem = Math.round( QB.arrayValue(matches, [ 1]).value );
      return ResolveItem;
   }
   await sub_PrintWrapped( "Which "  + (QB.func_LCase(  targetNoun))  + " do you mean?");
   var ___v2637929 = 0; ___l6478212: for ( i=  1; (1 > 0) ? ( i <=  matchCount) : ( i >=  matchCount);  i+=1) { if (QB.halted()) { return; } ___v2637929++;   if (___v2637929 % 100 == 0) { await QB.autoLimit(); }
      await QB.sub_Print(["  ",QB.PREVENT_NEWLINE, (QB.func_LTrim( (QB.func_Str(  i)))),QB.PREVENT_NEWLINE, ". ",QB.PREVENT_NEWLINE, (QB.func_RTrim( QB.arrayValue(Items, [QB.arrayValue(matches, [ i]).value]).value .itemName))]);
   } 
   await QB.sub_Print(["  0. Cancel"]);
   var choiceStr = '';  /* STRING */ 
   var choice = 0;  /* INTEGER */ 
   choiceStr = (await func_GetPlayerInput( "Enter number: "));
   choice = Math.round( (QB.func_Val(  choiceStr)) );
   if ( choice >=  1 &  choice <=  matchCount) {
      ResolveItem = Math.round( QB.arrayValue(matches, [ choice]).value );
   } else {
      await sub_PrintWrapped( "Never mind.");
      ResolveItem = Math.round(  0 );
   }
return ResolveItem;
}
async function sub_ExecuteCommand() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   ___v8298016: { var ___v2793421 =  CurrentCmd.verb; 
      if (___v2793421 == "LOOK") {___v8246021: { 
      if ( CurrentCmd.item1ID > 0) {
         await sub_PrintWrapped( (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .desc)));
      } else {
         await sub_LookRoom();
      }
      } } else if (___v2793421 == "NORTH"  || ___v2793421 ==   "N") {___v5891630: { 
      await sub_MovePlayer( QB.arrayValue(Rooms, [ CurrentRoom]).value .n);
      } } else if (___v2793421 == "SOUTH"  || ___v2793421 ==   "S") {___v9860932: { 
      await sub_MovePlayer( QB.arrayValue(Rooms, [ CurrentRoom]).value .s);
      } } else if (___v2793421 == "EAST"  || ___v2793421 ==   "E") {___v9109643: { 
      await sub_MovePlayer( QB.arrayValue(Rooms, [ CurrentRoom]).value .e);
      } } else if (___v2793421 == "WEST"  || ___v2793421 ==   "W") {___v2268660: { 
      await sub_MovePlayer( QB.arrayValue(Rooms, [ CurrentRoom]).value .w);
      } } else if (___v2793421 == "TAKE") {___v6951155: { 
      if ( CurrentCmd.item1ID ==   0) {
         await sub_PrintWrapped( "Take what?");
      } else if (QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .location ==   0) {
         await sub_PrintWrapped( "You already have the "  + (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .itemName))  + ".");
      } else if (QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .canTake ==   0) {
         await sub_PrintWrapped( "You can't take the "  + (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .itemName))  + ".");
      } else {
         QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .location = Math.round(  0 );
         await sub_PrintWrapped( "Taken: "  + (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .itemName))  + ".");
      }
      } } else if (___v2793421 == "DROP") {___v9800032: { 
      if ( CurrentCmd.item1ID ==   0) {
         await sub_PrintWrapped( "Drop what?");
      } else if (QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .location !=   0) {
         await sub_PrintWrapped( "You aren't carrying that.");
      } else {
         QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .location = Math.round(  CurrentRoom );
         await sub_PrintWrapped( "Dropped: "  + (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .itemName))  + ".");
      }
      } } else if (___v2793421 == "UNLOCK") {___v2439314: { 
      if ( CurrentCmd.item1ID ==   0) {
         await sub_PrintWrapped( "Unlock what?");
      } else if ( CurrentCmd.prep !=  "WITH"  |  CurrentCmd.item2ID ==   0) {
         await sub_PrintWrapped( "Specify what to unlock it with (e.g., UNLOCK CHEST WITH BRASS KEY).");
      } else if (QB.arrayValue(Items, [ CurrentCmd.item2ID]).value .location !=   0) {
         await sub_PrintWrapped( "You aren't holding the "  + (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item2ID]).value .itemName))  + ".");
      } else if (QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .isLocked ==   0) {
         await sub_PrintWrapped( "It isn't locked.");
      } else if (QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .unlockKeyID ==   CurrentCmd.item2ID) {
         QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .isLocked = Math.round(  0 );
         await sub_PrintWrapped( "Click! You unlocked the "  + (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .itemName))  + ".");
      } else {
         await sub_PrintWrapped( "The "  + (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item2ID]).value .itemName))  + " doesn't fit.");
      }
      } } else if (___v2793421 == "OPEN") {___v5338731: { 
      if ( CurrentCmd.item1ID ==   0) {
         await sub_PrintWrapped( "Open what?");
      } else if (QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .isContainer ==   0) {
         await sub_PrintWrapped( "You can't open that.");
      } else if (QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .isLocked ==   1) {
         await sub_PrintWrapped( "The "  + (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .itemName))  + " is locked.");
      } else if (QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .isOpen ==   1) {
         await sub_PrintWrapped( "It is already open.");
      } else {
         QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .isOpen = Math.round(  1 );
         await sub_PrintWrapped( "You open the "  + (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .itemName))  + ". Inside is a glowing gem!");
      }
      } } else if (___v2793421 == "INVENTORY") {___v1063697: { 
      await sub_ShowInventory();
      } } else if (___v2793421 == "HELP") {___v9994146: { 
      await sub_PrintWrapped( "Commands: LOOK, EXAMINE [item], TAKE [item], DROP [item], UNLOCK [item] WITH [key], OPEN [item], INVENTORY, NORTH, SOUTH, EAST, WEST, QUIT");
      } } else if (___v2793421 == "QUIT") {___v6761759: { 
      GameRunning = Math.round(  0 );
      } } else { ___v157039: { 
      await sub_PrintWrapped( "I don't understand the verb '"  + (QB.func_LCase(  CurrentCmd.verb))  + "'.");
    }  } } 
}
async function sub_PrintWrapped(rawText/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var remaining = '';  /* STRING */ 
   var maxWidth = 0;  /* INTEGER */ 
   var cutPos = 0;  /* INTEGER */ 
   var i = 0;  /* INTEGER */ 
   maxWidth = Math.round(  SCREEN_COLS -  2 );
   remaining = (QB.func_LTrim( (QB.func_RTrim(  rawText))));
   var ___v1000522 = 0; ___l5751838: while ((QB.func_Len(  remaining))  > maxWidth) { if (QB.halted()) { return; }___v1000522++;   if (___v1000522 % 100 == 0) { await QB.autoLimit(); }
      cutPos = Math.round(  0 );
      var ___v7988844 = 0; ___l1030226: for ( i=  maxWidth; ( - 1 > 0) ? ( i <=  1) : ( i >=  1);  i+= - 1) { if (QB.halted()) { return; } ___v7988844++;   if (___v7988844 % 100 == 0) { await QB.autoLimit(); }
         if ((QB.func_Mid(  remaining,    i,    1))  ==  " " ) {
            cutPos = Math.round(  i );
            break ___l1030226;
         }
      } 
      if ( cutPos ==   0) {
         await QB.sub_Print([(QB.func_Left(  remaining,    maxWidth))]);
         remaining = (QB.func_LTrim( (QB.func_Mid(  remaining,    maxWidth +  1))));
      } else {
         await QB.sub_Print([(QB.func_Left(  remaining,    cutPos -  1))]);
         remaining = (QB.func_LTrim( (QB.func_Mid(  remaining,    cutPos +  1))));
      }
   }
   if ((QB.func_Len(  remaining))  > 0) {
      await QB.sub_Print([ remaining]);
   }
}
async function sub_LookRoom() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   var foundAny = 0;  /* INTEGER */ 
   await QB.sub_Print(["--- "  + (QB.func_RTrim( QB.arrayValue(Rooms, [ CurrentRoom]).value .title))  + " ---"]);
   await sub_PrintWrapped( (QB.func_RTrim( QB.arrayValue(Rooms, [ CurrentRoom]).value .desc)));
   foundAny = Math.round(  0 );
   var ___v456492 = 0; ___l2844803: for ( i=  1; (1 > 0) ? ( i <=  TotalItems) : ( i >=  TotalItems);  i+=1) { if (QB.halted()) { return; } ___v456492++;   if (___v456492 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(Items, [ i]).value .location ==   CurrentRoom) {
         if ( foundAny ==   0) {
            await QB.sub_Print(["You see here:"]);
            foundAny = Math.round(  1 );
         }
         await QB.sub_Print(["  - A "  + (QB.func_RTrim( QB.arrayValue(Items, [ i]).value .itemName))]);
      }
   } 
}
async function sub_MovePlayer(destRoom/*INTEGER*/) {
if (QB.halted()) { return; }; destRoom = Math.round(destRoom); 
/* implicit variables: */ 
   if ( destRoom ==   0) {
      await sub_PrintWrapped( "You can't go that way.");
   } else {
      CurrentRoom = Math.round(  destRoom );
      await sub_LookRoom();
   }
}
async function sub_ShowInventory() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   var count = 0;  /* INTEGER */ 
   count = Math.round(  0 );
   await QB.sub_Print(["You are carrying:"]);
   var ___v3820107 = 0; ___l2957729: for ( i=  1; (1 > 0) ? ( i <=  TotalItems) : ( i >=  TotalItems);  i+=1) { if (QB.halted()) { return; } ___v3820107++;   if (___v3820107 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(Items, [ i]).value .location ==   0) {
         await QB.sub_Print(["  - A "  + (QB.func_RTrim( QB.arrayValue(Items, [ i]).value .itemName))]);
         count = Math.round(  count +  1 );
      }
   } 
   if ( count ==   0) {
      await QB.sub_Print(["  (Nothing)"]);
   }
}
async function func_NormalizeVerb(v/*STRING*/) {
if (QB.halted()) { return; }; 
var NormalizeVerb = null;
/* implicit variables: */ 
   ___v9485711: { var ___v3009705 =  v; 
      if (___v3009705 == "GET"  || ___v3009705 ==   "GRAB"  || ___v3009705 ==   "PICK") {___v9798294: { 
      NormalizeVerb = "TAKE";
      } } else if (___v3009705 == "EXAMINE"  || ___v3009705 ==   "X"  || ___v3009705 ==   "INSPECT"  || ___v3009705 ==   "READ"  || ___v3009705 ==   "L") {___v4013743: { 
      NormalizeVerb = "LOOK";
      } } else if (___v3009705 == "I"  || ___v3009705 ==   "INV") {___v2782800: { 
      NormalizeVerb = "INVENTORY";
      } } else if (___v3009705 == "EXIT"  || ___v3009705 ==   "BYE") {___v1604415: { 
      NormalizeVerb = "QUIT";
      } } else { ___v1628216: { 
      NormalizeVerb =  v;
    }  } } 
return NormalizeVerb;
}
async function func_IsPreposition(w/*STRING*/) {
if (QB.halted()) { return; }; 
var IsPreposition = null;
/* implicit variables: */ 
   ___v4100732: { var ___v6465871 =  w; 
      if (___v6465871 == "IN"  || ___v6465871 ==   "INTO"  || ___v6465871 ==   "ON"  || ___v6465871 ==   "ONTO"  || ___v6465871 ==   "WITH"  || ___v6465871 ==   "USING"  || ___v6465871 ==   "TO"  || ___v6465871 ==   "AT"  || ___v6465871 ==   "UNDER") {___v4127668: { 
      IsPreposition = Math.round(  1 );
      } } else { ___v7127305: { 
      IsPreposition = Math.round(  0 );
    }  } } 
return IsPreposition;
}

}