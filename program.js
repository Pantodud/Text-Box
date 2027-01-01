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
   var ___v7641413 = 0; ___l0: for ( j=  1; (1 > 0) ? ( j <=  arguments.length -  1) : ( j >=  arguments.length -  1);  j+=1) { if (QB.halted()) { return; } ___v7641413++;   if (___v7641413 % 100 == 0) { await QB.autoLimit(); }
      a2 =  arguments[j];
      if ((await func_IsJSArray(  a2)) ) {
         //-------- BEGIN JS native code block --------
            a = a.concat(a2);
//-------- END JS native code block --------
      } else if ( a2._dimensions) {
         var i = 0;  /* INTEGER */ 
         var ___v1068624 = 0; ___l3576428: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  a2))) : ( i >= (QB.func_UBound(  a2)));  i+=1) { if (QB.halted()) { return; } ___v1068624++;   if (___v1068624 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v480418 = 0; ___l7075312: for ( i=  0; (1 > 0) ? ( i <=  arguments.length - 1) : ( i >=  arguments.length - 1);  i+=1) { if (QB.halted()) { return; } ___v480418++;   if (___v480418 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v7288614 = 0; ___l5364588: for ( i=  1; (1 > 0) ? ( i <=  arguments.length -  1) : ( i >=  arguments.length -  1);  i+=1) { if (QB.halted()) { return; } ___v7288614++;   if (___v7288614 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v2480838 = 0; ___l6161923: for ( i=  arguments.length -  1; ( - 1 > 0) ? ( i <=  1) : ( i >=  1);  i+= - 1) { if (QB.halted()) { return; } ___v2480838++;   if (___v2480838 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v9476965 = 0; ___l4082566: for ( i=  1; (1 > 0) ? ( i <=  a.length) : ( i >=  a.length);  i+=1) { if (QB.halted()) { return; } ___v9476965++;   if (___v9476965 % 100 == 0) { await QB.autoLimit(); }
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
      var ___v9837131 = 0; ___l7070014: while ( e) { if (QB.halted()) { return; }___v9837131++;   if (___v9837131 % 100 == 0) { await QB.autoLimit(); }
         await sub_Remove(  e);
         e = (await JSArray.func_Pop(  QB._domElements));
      }
   } else {
      QB._domElements = await JSArray.func_Create();
   }
   if ( QB._domEvents) {
      e = (await JSArray.func_Pop(  QB._domEvents));
      var ___v4633799 = 0; ___l4271988: while ( e) { if (QB.halted()) { return; }___v4633799++;   if (___v4633799 % 100 == 0) { await QB.autoLimit(); }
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
/* global constants: */ const MAX_ROOMS  =    50; const MAX_ITEMS  =    100; const MAX_WORDS  =    20; const SCREEN_COLS  =    44; 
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
   // Width SCREEN_COLS, 24
   QB.sub_Color(  7,    0);
   QB.sub_Cls(undefined, undefined);
   await sub_SetupMobileUI();
   await QB.sub_Print([""]);
   await QB.sub_Print([""]);
   await QB.sub_Print([""]);
   await QB.sub_Print(["=========================================="]);
   await QB.sub_Print(["  CROSS-PLATFORM BASIC ADVENTURE ENGINE"]);
   await QB.sub_Print(["=========================================="]);
   await sub_PrintWrapped( "Type HELP for commands.");
   await QB.sub_Print([""]);
   await sub_LookRoom();
   var ___v6304556 = 0; ___l6800396: while ( GameRunning ==   1) { if (QB.halted()) { return; }___v6304556++;   if (___v6304556 % 100 == 0) { await QB.autoLimit(); }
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
   bar.style.top = "0";
   bar.style.zIndex = "99999";
   bar.style.display = "flex";
   bar.style.gap = "8px";
   bar.style.padding = "8px";
   bar.style.backgroundColor = "#111111";
   bar.style.borderBottom = "1px solid #444";
   bar.style.pointerEvents = "auto";
   HtmlInput = (await Dom.func_Create( "input" ,    bar));
   HtmlInput.type = "text";
   HtmlInput.placeholder = "Tap here & type command...";
   HtmlInput.autocomplete = "off";
   HtmlInput.autocapitalize = "none";
   HtmlInput.spellcheck = "false";
   HtmlInput.style.flex = "1";
   HtmlInput.style.fontSize = "16px";
   HtmlInput.style.padding = "8px 10px";
   HtmlInput.style.borderRadius = "6px";
   HtmlInput.style.border = "1px solid #888";
   HtmlInput.style.backgroundColor = "#222222";
   HtmlInput.style.color = "#ffffff";
   HtmlInput.style.userSelect = "text";
   HtmlInput.style.webkitUserSelect = "text";
   HtmlBtn = (await Dom.func_Create( "button" ,    bar,   "Send"));
   HtmlBtn.style.fontSize = "16px";
   HtmlBtn.style.padding = "8px 16px";
   HtmlBtn.style.borderRadius = "6px";
   HtmlBtn.style.border = "none";
   HtmlBtn.style.backgroundColor = "#2e7d32";
   HtmlBtn.style.color = "#ffffff";
   HtmlBtn.style.fontWeight = "bold";
   await Dom.sub_Event(  HtmlInput,   "touchstart" ,    sub_OnMobileTap);
   await Dom.sub_Event(  HtmlInput,   "click" ,    sub_OnMobileTap);
   await Dom.sub_Event(  HtmlInput,   "keydown" ,    sub_OnMobileKeyDown);
   await Dom.sub_Event(  HtmlInput,   "keypress" ,    sub_OnMobileKeyPress);
   await Dom.sub_Event(  HtmlInput,   "keyup" ,    sub_OnMobileKeyUp);
   await Dom.sub_Event(  HtmlBtn,   "click" ,    sub_OnMobileSubmit);
}
async function sub_OnMobileTap(event/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   // event.stopPropagation
   // HtmlInput.focus
}
async function sub_OnMobileKeyDown(event/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   // event.stopPropagation
   if ( event.key ==  "Enter" ) {
      await sub_OnMobileSubmit(  event);
   }
}
async function sub_OnMobileKeyPress(event/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   // event.stopPropagation
}
async function sub_OnMobileKeyUp(event/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   // event.stopPropagation
}
async function sub_OnMobileSubmit(event/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   // event.stopPropagation
   if ((QB.func_Len( (QB.func_LTrim( (QB.func_RTrim(  HtmlInput.value))))))  > 0) {
      SubmittedText =  HtmlInput.value;
      HtmlInput.value = "";
      InputReady = Math.round(  1 );
   }
}
async function func_GetPlayerInput(promptText/*STRING*/) {
if (QB.halted()) { return; }; 
var GetPlayerInput = null;
/* implicit variables: */ 
   await QB.sub_Print([ promptText,QB.PREVENT_NEWLINE]);
   InputReady = Math.round(  0 );
   SubmittedText = "";
   var ___v5319874 = 0; ___l2269004: while ( InputReady ==   0) { if (QB.halted()) { return; }___v5319874++;   if (___v5319874 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v2788304 = 0; ___l209622: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  cleanText))) : ( i >= (QB.func_Len(  cleanText)));  i+=1) { if (QB.halted()) { return; } ___v2788304++;   if (___v2788304 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v1979270 = 0; ___l5183483: for ( i=  2; (1 > 0) ? ( i <=  tokenCount) : ( i >=  tokenCount);  i+=1) { if (QB.halted()) { return; } ___v1979270++;   if (___v1979270 % 100 == 0) { await QB.autoLimit(); }
      if ((await func_IsPreposition( QB.arrayValue(tokens, [ i]).value))  ==   1) {
         prepIndex = Math.round(  i );
         CurrentCmd.prep = QB.arrayValue(tokens, [ i]).value;
         break ___l5183483;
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
   var ___v7473842 = 0; ___l6522939: for ( i=  1; (1 > 0) ? ( i <=  TotalItems) : ( i >=  TotalItems);  i+=1) { if (QB.halted()) { return; } ___v7473842++;   if (___v7473842 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v6907899 = 0; ___l2750404: for ( i=  1; (1 > 0) ? ( i <=  matchCount) : ( i >=  matchCount);  i+=1) { if (QB.halted()) { return; } ___v6907899++;   if (___v6907899 % 100 == 0) { await QB.autoLimit(); }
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
   ___v6660608: { var ___v1348867 =  CurrentCmd.verb; 
      if (___v1348867 == "LOOK") {___v6696454: { 
      if ( CurrentCmd.item1ID > 0) {
         await sub_PrintWrapped( (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .desc)));
      } else {
         await sub_LookRoom();
      }
      } } else if (___v1348867 == "NORTH"  || ___v1348867 ==   "N") {___v3050709: { 
      await sub_MovePlayer( QB.arrayValue(Rooms, [ CurrentRoom]).value .n);
      } } else if (___v1348867 == "SOUTH"  || ___v1348867 ==   "S") {___v1477568: { 
      await sub_MovePlayer( QB.arrayValue(Rooms, [ CurrentRoom]).value .s);
      } } else if (___v1348867 == "EAST"  || ___v1348867 ==   "E") {___v3103119: { 
      await sub_MovePlayer( QB.arrayValue(Rooms, [ CurrentRoom]).value .e);
      } } else if (___v1348867 == "WEST"  || ___v1348867 ==   "W") {___v9383081: { 
      await sub_MovePlayer( QB.arrayValue(Rooms, [ CurrentRoom]).value .w);
      } } else if (___v1348867 == "TAKE") {___v1448348: { 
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
      } } else if (___v1348867 == "DROP") {___v9412093: { 
      if ( CurrentCmd.item1ID ==   0) {
         await sub_PrintWrapped( "Drop what?");
      } else if (QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .location !=   0) {
         await sub_PrintWrapped( "You aren't carrying that.");
      } else {
         QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .location = Math.round(  CurrentRoom );
         await sub_PrintWrapped( "Dropped: "  + (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .itemName))  + ".");
      }
      } } else if (___v1348867 == "UNLOCK") {___v2417220: { 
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
      } } else if (___v1348867 == "OPEN") {___v4587751: { 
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
      } } else if (___v1348867 == "INVENTORY") {___v8893418: { 
      await sub_ShowInventory();
      } } else if (___v1348867 == "HELP") {___v399634: { 
      await sub_PrintWrapped( "Commands: LOOK, EXAMINE [item], TAKE [item], DROP [item], UNLOCK [item] WITH [key], OPEN [item], INVENTORY, NORTH, SOUTH, EAST, WEST, QUIT");
      } } else if (___v1348867 == "QUIT") {___v1986333: { 
      GameRunning = Math.round(  0 );
      } } else { ___v785196: { 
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
   var ___v1962776 = 0; ___l8086727: while ((QB.func_Len(  remaining))  > maxWidth) { if (QB.halted()) { return; }___v1962776++;   if (___v1962776 % 100 == 0) { await QB.autoLimit(); }
      cutPos = Math.round(  0 );
      var ___v6928664 = 0; ___l2367710: for ( i=  maxWidth; ( - 1 > 0) ? ( i <=  1) : ( i >=  1);  i+= - 1) { if (QB.halted()) { return; } ___v6928664++;   if (___v6928664 % 100 == 0) { await QB.autoLimit(); }
         if ((QB.func_Mid(  remaining,    i,    1))  ==  " " ) {
            cutPos = Math.round(  i );
            break ___l2367710;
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
   var ___v5930740 = 0; ___l293531: for ( i=  1; (1 > 0) ? ( i <=  TotalItems) : ( i >=  TotalItems);  i+=1) { if (QB.halted()) { return; } ___v5930740++;   if (___v5930740 % 100 == 0) { await QB.autoLimit(); }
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
   var ___v731166 = 0; ___l1198679: for ( i=  1; (1 > 0) ? ( i <=  TotalItems) : ( i >=  TotalItems);  i+=1) { if (QB.halted()) { return; } ___v731166++;   if (___v731166 % 100 == 0) { await QB.autoLimit(); }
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
   ___v2970642: { var ___v499794 =  v; 
      if (___v499794 == "GET"  || ___v499794 ==   "GRAB"  || ___v499794 ==   "PICK") {___v9602898: { 
      NormalizeVerb = "TAKE";
      } } else if (___v499794 == "EXAMINE"  || ___v499794 ==   "X"  || ___v499794 ==   "INSPECT"  || ___v499794 ==   "READ"  || ___v499794 ==   "L") {___v9446731: { 
      NormalizeVerb = "LOOK";
      } } else if (___v499794 == "I"  || ___v499794 ==   "INV") {___v5068431: { 
      NormalizeVerb = "INVENTORY";
      } } else if (___v499794 == "EXIT"  || ___v499794 ==   "BYE") {___v9618737: { 
      NormalizeVerb = "QUIT";
      } } else { ___v1096603: { 
      NormalizeVerb =  v;
    }  } } 
return NormalizeVerb;
}
async function func_IsPreposition(w/*STRING*/) {
if (QB.halted()) { return; }; 
var IsPreposition = null;
/* implicit variables: */ 
   ___v1895559: { var ___v3151653 =  w; 
      if (___v3151653 == "IN"  || ___v3151653 ==   "INTO"  || ___v3151653 ==   "ON"  || ___v3151653 ==   "ONTO"  || ___v3151653 ==   "WITH"  || ___v3151653 ==   "USING"  || ___v3151653 ==   "TO"  || ___v3151653 ==   "AT"  || ___v3151653 ==   "UNDER") {___v7811670: { 
      IsPreposition = Math.round(  1 );
      } } else { ___v2994856: { 
      IsPreposition = Math.round(  0 );
    }  } } 
return IsPreposition;
}

}