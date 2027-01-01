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
/* global constants: */ const MAX_GAMES  =    50; const MAX_ROOMS  =    500; const MAX_ITEMS  =    1000; const MAX_WORDS  =    20; const MAX_HISTORY  =    500; const WIN_W  =    360; const WIN_H  =    640; const SCREEN_COLS  =    44; const IMG_TOP_Y  =    44; const IMG_HEIGHT  =    160; 
/* shared variables: */ var GameCatalog = QB.initArray([0], {fileName:'',title:'',tagline:''}); var TotalCatalogGames = 0; var ActiveWorldFile = ''; var ActiveGameTitle = ''; var Rooms = QB.initArray([0], {title:'',desc:'',imgFile:'',bgmFile:'',n:0,s:0,e:0,w:0,isDark:0,defined:0}); var Items = QB.initArray([0], {itemName:'',noun:'',adj:'',desc:'',location:0,canTake:0,isContainer:0,isOpen:0,isLocked:0,unlockKeyID:0,openMsg:'',openSfxFile:'',isLight:0,isLit:0,isNPC:0,talkMsg:'',afterTalkMsg:'',reqTriggerID:0,lockedMsg:'',triggerItemID:0,triggerItem2ID:0,item1Used:0,item2Used:0,partialMsg:'',triggerMsg:'',sfxFile:'',consumeItem:0,unlockDir:'',unlockRoomID:0,unlockTargetRoomID:0,revealItemID:0,triggered:0,isEdible:0,eatMsg:'',points:0,pointsAwarded:0,isWinTrigger:0,winMsg:'',defined:0}); var CurrentCmd = {verb:'',noun1:'',adj1:'',prep:'',noun2:'',adj2:'',item1ID:0,item2ID:0,valid:0}; var TotalRooms = 0; var TotalItems = 0; var CurrentRoom = 0; var GameRunning = 0; var AppRunning = 0; var MainScreen = 0; var ImagesEnabled = 0; var HasRoomImage = 0; var SoundEnabled = 0; var CurrentBgmHandle = 0; var CurrentBgmName = ''; var LastSfxHandle = 0; var PlayerScore = 0; var MaxScore = 0; var TurnCount = 0; var WinRoomID = 0; var GlobalWinMsg = ''; var HistoryLog = QB.initArray([0], ''); var HistoryCount = 0; var CmdBtn = {}; var TempBtn = {}; var CurrentPrompt = ''; var SubmittedText = ''; var InputReady = 0; var IsSubPrompt = 0; 
/* static method variables: */ 
async function main() {
QB.start(); QB.setTypeMap({ GXPOSITION:[{ name: 'x', type: 'LONG' }, { name: 'y', type: 'LONG' }], GXDEVICEINPUT:[{ name: 'deviceId', type: 'INTEGER' }, { name: 'deviceType', type: 'INTEGER' }, { name: 'inputType', type: 'INTEGER' }, { name: 'inputId', type: 'INTEGER' }, { name: 'inputValue', type: 'INTEGER' }], FETCHRESPONSE:[{ name: 'ok', type: 'INTEGER' }, { name: 'status', type: 'INTEGER' }, { name: 'statusText', type: 'STRING' }, { name: 'text', type: 'STRING' }], GAMEENTRYTYPE:[{ name: 'fileName', type: 'STRING' }, { name: 'title', type: 'STRING' }, { name: 'tagline', type: 'STRING' }], ROOMTYPE:[{ name: 'title', type: 'STRING' }, { name: 'desc', type: 'STRING' }, { name: 'imgFile', type: 'STRING' }, { name: 'bgmFile', type: 'STRING' }, { name: 'n', type: 'INTEGER' }, { name: 's', type: 'INTEGER' }, { name: 'e', type: 'INTEGER' }, { name: 'w', type: 'INTEGER' }, { name: 'isDark', type: 'INTEGER' }, { name: 'defined', type: 'INTEGER' }], ITEMTYPE:[{ name: 'itemName', type: 'STRING' }, { name: 'noun', type: 'STRING' }, { name: 'adj', type: 'STRING' }, { name: 'desc', type: 'STRING' }, { name: 'location', type: 'INTEGER' }, { name: 'canTake', type: 'INTEGER' }, { name: 'isContainer', type: 'INTEGER' }, { name: 'isOpen', type: 'INTEGER' }, { name: 'isLocked', type: 'INTEGER' }, { name: 'unlockKeyID', type: 'INTEGER' }, { name: 'openMsg', type: 'STRING' }, { name: 'openSfxFile', type: 'STRING' }, { name: 'isLight', type: 'INTEGER' }, { name: 'isLit', type: 'INTEGER' }, { name: 'isNPC', type: 'INTEGER' }, { name: 'talkMsg', type: 'STRING' }, { name: 'afterTalkMsg', type: 'STRING' }, { name: 'reqTriggerID', type: 'INTEGER' }, { name: 'lockedMsg', type: 'STRING' }, { name: 'triggerItemID', type: 'INTEGER' }, { name: 'triggerItem2ID', type: 'INTEGER' }, { name: 'item1Used', type: 'INTEGER' }, { name: 'item2Used', type: 'INTEGER' }, { name: 'partialMsg', type: 'STRING' }, { name: 'triggerMsg', type: 'STRING' }, { name: 'sfxFile', type: 'STRING' }, { name: 'consumeItem', type: 'INTEGER' }, { name: 'unlockDir', type: 'STRING' }, { name: 'unlockRoomID', type: 'INTEGER' }, { name: 'unlockTargetRoomID', type: 'INTEGER' }, { name: 'revealItemID', type: 'INTEGER' }, { name: 'triggered', type: 'INTEGER' }, { name: 'isEdible', type: 'INTEGER' }, { name: 'eatMsg', type: 'STRING' }, { name: 'points', type: 'INTEGER' }, { name: 'pointsAwarded', type: 'INTEGER' }, { name: 'isWinTrigger', type: 'INTEGER' }, { name: 'winMsg', type: 'STRING' }, { name: 'defined', type: 'INTEGER' }], PARSEDCMDTYPE:[{ name: 'verb', type: 'STRING' }, { name: 'noun1', type: 'STRING' }, { name: 'adj1', type: 'STRING' }, { name: 'prep', type: 'STRING' }, { name: 'noun2', type: 'STRING' }, { name: 'adj2', type: 'STRING' }, { name: 'item1ID', type: 'INTEGER' }, { name: 'item2ID', type: 'INTEGER' }, { name: 'valid', type: 'INTEGER' }]});
    await GX.registerGameEvents(function(e){});
    QB.sub_Screen(0);

/* implicit variables: */ 
   QB.resizeArray(GameCatalog, [{l: 1,u: MAX_GAMES}], {fileName:'',title:'',tagline:''}, false);  /* GAMEENTRYTYPE */ 
   TotalCatalogGames = 0;  /* INTEGER */ 
   ActiveWorldFile = '';  /* STRING */ 
   ActiveGameTitle = '';  /* STRING */ 
   QB.resizeArray(Rooms, [{l: 1,u: MAX_ROOMS}], {title:'',desc:'',imgFile:'',bgmFile:'',n:0,s:0,e:0,w:0,isDark:0,defined:0}, false);  /* ROOMTYPE */ 
   QB.resizeArray(Items, [{l: 1,u: MAX_ITEMS}], {itemName:'',noun:'',adj:'',desc:'',location:0,canTake:0,isContainer:0,isOpen:0,isLocked:0,unlockKeyID:0,openMsg:'',openSfxFile:'',isLight:0,isLit:0,isNPC:0,talkMsg:'',afterTalkMsg:'',reqTriggerID:0,lockedMsg:'',triggerItemID:0,triggerItem2ID:0,item1Used:0,item2Used:0,partialMsg:'',triggerMsg:'',sfxFile:'',consumeItem:0,unlockDir:'',unlockRoomID:0,unlockTargetRoomID:0,revealItemID:0,triggered:0,isEdible:0,eatMsg:'',points:0,pointsAwarded:0,isWinTrigger:0,winMsg:'',defined:0}, false);  /* ITEMTYPE */ 
   CurrentCmd = {verb:'',noun1:'',adj1:'',prep:'',noun2:'',adj2:'',item1ID:0,item2ID:0,valid:0};  /* PARSEDCMDTYPE */ 
   TotalRooms = 0;  /* INTEGER */ 
   TotalItems = 0;  /* INTEGER */ 
   CurrentRoom = 0;  /* INTEGER */ 
   GameRunning = 0;  /* INTEGER */ 
   AppRunning = 0;  /* INTEGER */ 
   MainScreen = 0;  /* LONG */ 
   ImagesEnabled = 0;  /* INTEGER */ 
   HasRoomImage = 0;  /* INTEGER */ 
   SoundEnabled = 0;  /* INTEGER */ 
   CurrentBgmHandle = 0;  /* LONG */ 
   CurrentBgmName = '';  /* STRING */ 
   LastSfxHandle = 0;  /* LONG */ 
   PlayerScore = 0;  /* INTEGER */ 
   MaxScore = 0;  /* INTEGER */ 
   TurnCount = 0;  /* INTEGER */ 
   WinRoomID = 0;  /* INTEGER */ 
   GlobalWinMsg = '';  /* STRING */ 
   QB.resizeArray(HistoryLog, [{l: 1,u: MAX_HISTORY}], '', false);  /* STRING */ 
   HistoryCount = 0;  /* INTEGER */ 
   CmdBtn = {};  /* OBJECT */ 
   TempBtn = {};  /* OBJECT */ 
   CurrentPrompt = '';  /* STRING */ 
   SubmittedText = '';  /* STRING */ 
   InputReady = 0;  /* INTEGER */ 
   IsSubPrompt = 0;  /* INTEGER */ 
   MainScreen = Math.round( (QB.func__NewImage(  WIN_W,    WIN_H,    32)) );
   QB.sub_Screen(  MainScreen);
   QB.sub_Color( (QB.func__RGB32(  225,    225,    225)) ,   (QB.func__RGB32(  12,    14,    18)));
   QB.sub_Cls(undefined, undefined);
   ImagesEnabled = Math.round(  1 );
   HasRoomImage = Math.round(  0 );
   SoundEnabled = Math.round(  1 );
   CurrentBgmHandle = Math.round(  0 );
   CurrentBgmName = "";
   LastSfxHandle = Math.round(  0 );
   await sub_SetupMobileUI();
   AppRunning = Math.round(  1 );
   var ___v6304556 = 0; ___l6800396: while ( AppRunning ==   1) { if (QB.halted()) { return; }___v6304556++;   if (___v6304556 % 100 == 0) { await QB.autoLimit(); }
      if (await func_ChooseGameFromCatalog() ==   0) {
         break ___l6800396;
      }
      await sub_StartSelectedGame();
   }
   await sub_StopRoomAudio();
   QB.sub_Cls(undefined, undefined);
   await sub_PrintHeaderSpacer();
   await QB.sub_Print(["Thanks for playing!"]);
   QB.halt(); return;
/* implicit variables: */ 
/* implicit variables: */ 
/* implicit variables: */ 
QB.end();
} await main();

async function sub_PlayRoomAudio(roomID/*INTEGER*/) {
if (QB.halted()) { return; }; roomID = Math.round(roomID); 
/* implicit variables: */ 
   var newTrack = '';  /* STRING */ 
   newTrack = (QB.func_LTrim( (QB.func_RTrim( QB.arrayValue(Rooms, [ roomID]).value .bgmFile))));
   if ( SoundEnabled ==   0) {
      await sub_StopRoomAudio();
      return;
   }
   if ((QB.func_Len(  newTrack))  > 0 &  newTrack ==   CurrentBgmName &  CurrentBgmHandle > 0) {
      return;
   }
   await sub_StopRoomAudio();
   if ((QB.func_Len(  newTrack))  > 0 & (await QB.func__FileExists(  newTrack)) ) {
      CurrentBgmHandle = Math.round( (await QB.func__SndOpen(  newTrack)) );
      if ( CurrentBgmHandle > 0) {
         CurrentBgmName =  newTrack;
         QB.sub__SndVol(  CurrentBgmHandle,    0.45);
         QB.sub__SndLoop(  CurrentBgmHandle);
      }
   }
}
async function sub_StopRoomAudio() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   if ( CurrentBgmHandle > 0) {
      QB.sub__SndStop(  CurrentBgmHandle);
      QB.sub__SndClose(  CurrentBgmHandle);
      CurrentBgmHandle = Math.round(  0 );
   }
   CurrentBgmName = "";
}
async function sub_PlaySoundEffect(sfxPath/*STRING*/,fallbackTone/*INTEGER*/) {
if (QB.halted()) { return; }; fallbackTone = Math.round(fallbackTone); 
/* implicit variables: */ 
   if ( SoundEnabled ==   0) {
      return;
   }
   var cleanPath = '';  /* STRING */ 
   cleanPath = (QB.func_LTrim( (QB.func_RTrim(  sfxPath))));
   if ( LastSfxHandle > 0) {
      if ((QB.func__SndPlaying(  LastSfxHandle))  ==   0) {
         QB.sub__SndClose(  LastSfxHandle);
         LastSfxHandle = Math.round(  0 );
      }
   }
   if ((QB.func_Len(  cleanPath))  > 0 & (await QB.func__FileExists(  cleanPath)) ) {
      var h = 0;  /* LONG */ 
      h = Math.round( (await QB.func__SndOpen(  cleanPath)) );
      if ( h > 0) {
         QB.sub__SndVol(  h,    0.85);
         QB.sub__SndPlay(  h);
         LastSfxHandle = Math.round(  h );
         return;
      }
   }
   ___v5319874: { var ___v2269004 =  fallbackTone; 
      if (___v2269004 ==  1) {___v209622: { 
      await QB.sub_Sound(  523,    1.5);
      await QB.sub_Sound(  659,    2);
      } } else if (___v2269004 ==  2) {___v2788304: { 
      await QB.sub_Sound(  440,    1.5);
      await QB.sub_Sound(  554,    1.5);
      await QB.sub_Sound(  659,    2.5);
      } } else if (___v2269004 ==  3) {___v5183483: { 
      await QB.sub_Sound(  523,    2);
      await QB.sub_Sound(  659,    2);
      await QB.sub_Sound(  784,    2);
      await QB.sub_Sound(  1046,    5);
    }  } } 
}
async function sub_RenderRoomIllustration(roomID/*INTEGER*/,isPitchBlack/*INTEGER*/) {
if (QB.halted()) { return; }; roomID = Math.round(roomID); isPitchBlack = Math.round(isPitchBlack); 
/* implicit variables: */ 
   var imgPath = '';  /* STRING */ 
   var autoPath = '';  /* STRING */ 
   var picHandle = 0;  /* LONG */ 
   var waitTicks = 0;  /* INTEGER */ 
   QB.sub_Line(false,  0 ,   IMG_TOP_Y, false,  WIN_W -  1 ,   IMG_TOP_Y +  IMG_HEIGHT +  4,   (QB.func__RGB32(  12,    14,    18)) , 'BF', undefined);
   HasRoomImage = Math.round(  0 );
   if ( ImagesEnabled ==   0) {
      await sub_SetTextViewport(  0);
      return;
   }
   if ( isPitchBlack ==   1) {
      QB.sub_Line(false,  4 ,   IMG_TOP_Y +  2, false,  WIN_W -  5 ,   IMG_TOP_Y +  IMG_HEIGHT -  2,   (QB.func__RGB32(  5,    5,    8)) , 'BF', undefined);
      QB.sub_Line(false,  4 ,   IMG_TOP_Y +  2, false,  WIN_W -  5 ,   IMG_TOP_Y +  IMG_HEIGHT -  2,   (QB.func__RGB32(  60,    65,    75)) , 'B', undefined);
      HasRoomImage = Math.round(  1 );
      await sub_SetTextViewport(  1);
      return;
   }
   imgPath = (QB.func_LTrim( (QB.func_RTrim( QB.arrayValue(Rooms, [ roomID]).value .imgFile))));
   if ((QB.func_Len(  imgPath))  ==   0) {
      autoPath = "room_"  + (QB.func_LTrim( (QB.func_Str(  roomID))))  + ".png";
      if ((await QB.func__FileExists(  autoPath)) ) {
         imgPath =  autoPath;
      }
   }
   if ((QB.func_Len(  imgPath))  > 0 & (await QB.func__FileExists(  imgPath)) ) {
      picHandle = Math.round( (await QB.func__LoadImage(  imgPath,    32)) );
      if ( picHandle < - 1) {
         waitTicks = Math.round(  0 );
         var ___v6522939 = 0; ___l1979270: while ((QB.func__Width(  picHandle))  ==   0 &  waitTicks < 30) { if (QB.halted()) { return; }___v6522939++;   if (___v6522939 % 100 == 0) { await QB.autoLimit(); }
            await QB.sub__Limit(  30);
            waitTicks = Math.round(  waitTicks +  1 );
         }
         if ((QB.func__Width(  picHandle))  > 0) {
            QB.sub_Line(false,  3 ,   IMG_TOP_Y +  1, false,  WIN_W -  4 ,   IMG_TOP_Y +  IMG_HEIGHT -  1,   (QB.func__RGB32(  95,    105,    120)) , 'B', undefined);
            QB.sub__PutImage(false,  4 ,   IMG_TOP_Y +  2, false,  WIN_W -  5 ,   IMG_TOP_Y +  IMG_HEIGHT -  2,    picHandle, undefined, false, undefined, undefined, false, undefined, undefined, false);
            QB.sub__FreeImage(  picHandle);
            HasRoomImage = Math.round(  1 );
            await sub_SetTextViewport(  1);
            return;
         }
         QB.sub__FreeImage(  picHandle);
      }
   }
   await sub_SetTextViewport(  0);
}
async function sub_SetTextViewport(withImage/*INTEGER*/) {
if (QB.halted()) { return; }; withImage = Math.round(withImage); 
/* implicit variables: */ 
   var topRow = 0;  /* INTEGER */ 
   var botRow = 0;  /* INTEGER */ 
   botRow = Math.round(  39 );
   if ( withImage ==   1) {
      topRow = Math.round(  14 );
   } else {
      topRow = Math.round(  4 );
   }
   QB.sub_Locate(  topRow,    1);
}
async function sub_PrintHeaderSpacer() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   QB.sub_Cls(undefined, undefined);
   QB.sub_Locate(  4,    1);
}
async function func_GetSaveKey() {
if (QB.halted()) { return; }; 
var GetSaveKey = null;
/* implicit variables: */ 
   var cleanName = '';  /* STRING */ 
   var i = 0;  /* INTEGER */ 
   var ch = '';  /* STRING */ 
   cleanName = "";
   var ___v2750404 = 0; ___l7473842: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  ActiveWorldFile))) : ( i >= (QB.func_Len(  ActiveWorldFile)));  i+=1) { if (QB.halted()) { return; } ___v2750404++;   if (___v2750404 % 100 == 0) { await QB.autoLimit(); }
      ch = (QB.func_Mid(  ActiveWorldFile,    i,    1));
      if (( ch >= "a"  &  ch <= "z")  | ( ch >= "A"  &  ch <= "Z")  | ( ch >= "0"  &  ch <= "9") ) {
         cleanName =  cleanName +  ch;
      } else {
         cleanName =  cleanName + "_";
      }
   } 
   GetSaveKey = "adv_save_"  +  cleanName;
return GetSaveKey;
}
async function sub_SaveGame() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var payload = '';  /* STRING */ 
   var sep = '';  /* STRING */ 
   var i = 0;  /* INTEGER */ 
   sep = "|";
   payload = "ADVSAVE1"  +  sep +  ActiveWorldFile +  sep + (QB.func_LTrim( (QB.func_Str(  CurrentRoom))))  +  sep + (QB.func_LTrim( (QB.func_Str(  PlayerScore))))  +  sep + (QB.func_LTrim( (QB.func_Str(  TurnCount))))  +  sep + (QB.func_LTrim( (QB.func_Str(  TotalRooms))))  +  sep + (QB.func_LTrim( (QB.func_Str(  TotalItems))));
   var ___v1348867 = 0; ___l6907899: for ( i=  1; (1 > 0) ? ( i <=  TotalRooms) : ( i >=  TotalRooms);  i+=1) { if (QB.halted()) { return; } ___v1348867++;   if (___v1348867 % 100 == 0) { await QB.autoLimit(); }
      payload =  payload +  sep + (QB.func_LTrim( (QB.func_Str( QB.arrayValue(Rooms, [ i]).value .n))))  + ","  + (QB.func_LTrim( (QB.func_Str( QB.arrayValue(Rooms, [ i]).value .s))))  + ","  + (QB.func_LTrim( (QB.func_Str( QB.arrayValue(Rooms, [ i]).value .e))))  + ","  + (QB.func_LTrim( (QB.func_Str( QB.arrayValue(Rooms, [ i]).value .w))));
   } 
   var ___v6696454 = 0; ___l6660608: for ( i=  1; (1 > 0) ? ( i <=  TotalItems) : ( i >=  TotalItems);  i+=1) { if (QB.halted()) { return; } ___v6696454++;   if (___v6696454 % 100 == 0) { await QB.autoLimit(); }
      payload =  payload +  sep + (QB.func_LTrim( (QB.func_Str( QB.arrayValue(Items, [ i]).value .location))))  + ","  + (QB.func_LTrim( (QB.func_Str( QB.arrayValue(Items, [ i]).value .isOpen))))  + ","  + (QB.func_LTrim( (QB.func_Str( QB.arrayValue(Items, [ i]).value .isLocked))))  + ","  + (QB.func_LTrim( (QB.func_Str( QB.arrayValue(Items, [ i]).value .isLit))))  + ","  + (QB.func_LTrim( (QB.func_Str( QB.arrayValue(Items, [ i]).value .item1Used))))  + ","  + (QB.func_LTrim( (QB.func_Str( QB.arrayValue(Items, [ i]).value .item2Used))))  + ","  + (QB.func_LTrim( (QB.func_Str( QB.arrayValue(Items, [ i]).value .triggered))))  + ","  + (QB.func_LTrim( (QB.func_Str( QB.arrayValue(Items, [ i]).value .pointsAwarded))));
   } 
   var saveKey = '';  /* STRING */ 
   saveKey = await func_GetSaveKey();
   //-------- BEGIN JS native code block --------
    window.localStorage.setItem(saveKey, payload);
//-------- END JS native code block --------
   await sub_PrintWrapped( "Game saved to browser storage for '"  +  ActiveGameTitle + "'!");
}
async function sub_LoadGame() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var payload = '';  /* STRING */ 
   payload = "";
   var saveKey = '';  /* STRING */ 
   payload = "";
   saveKey = await func_GetSaveKey();
   //-------- BEGIN JS native code block --------
    payload = window.localStorage.getItem(saveKey) || "";
//-------- END JS native code block --------
   if ((QB.func_Len( (QB.func_LTrim( (QB.func_RTrim(  payload))))))  ==   0) {
      await sub_PrintWrapped( "No saved game found for '"  +  ActiveGameTitle + "'.");
      return;
   }
   var pos1 = 0;  /* INTEGER */ 
   var pos2 = 0;  /* INTEGER */ 
   var fieldVal = '';  /* STRING */ 
   var idx = 0;  /* INTEGER */ 
   var savedFile = '';  /* STRING */ 
   var savedRoom = 0;  /* INTEGER */ 
   var savedScore = 0;  /* INTEGER */ 
   var savedTurns = 0;  /* INTEGER */ 
   var savedRoomsCount = 0;  /* INTEGER */ 
   var savedItemsCount = 0;  /* INTEGER */ 
   pos1 = Math.round(  1 );
   idx = Math.round(  0 );
   var ___v1477568 = 0; ___l3050709: while ( idx < 7) { if (QB.halted()) { return; }___v1477568++;   if (___v1477568 % 100 == 0) { await QB.autoLimit(); }
      pos2 = Math.round( (QB.func_InStr(  pos1,    payload,   "|")) );
      if ( pos2 ==   0) {
         fieldVal = (QB.func_Mid(  payload,    pos1));
         pos1 = Math.round( (QB.func_Len(  payload))  +  1 );
      } else {
         fieldVal = (QB.func_Mid(  payload,    pos1,    pos2 -  pos1));
         pos1 = Math.round(  pos2 +  1 );
      }
      idx = Math.round(  idx +  1 );
      ___v9383081: { var ___v3103119 =  idx; 
         if (___v3103119 ==  1) {___v1448348: { 
         if ( fieldVal !=  "ADVSAVE1" ) {
            await sub_PrintWrapped( "Save data format is invalid.");
            return;
         }
         } } else if (___v3103119 ==  2) {___v9412093: { 
         savedFile =  fieldVal;
         } } else if (___v3103119 ==  3) {___v2417220: { 
         savedRoom = Math.round( (QB.func_Val(  fieldVal)) );
         } } else if (___v3103119 ==  4) {___v4587751: { 
         savedScore = Math.round( (QB.func_Val(  fieldVal)) );
         } } else if (___v3103119 ==  5) {___v8893418: { 
         savedTurns = Math.round( (QB.func_Val(  fieldVal)) );
         } } else if (___v3103119 ==  6) {___v399634: { 
         savedRoomsCount = Math.round( (QB.func_Val(  fieldVal)) );
         } } else if (___v3103119 ==  7) {___v1986333: { 
         savedItemsCount = Math.round( (QB.func_Val(  fieldVal)) );
       }  } } 
   }
   if ( savedFile !=   ActiveWorldFile |  savedRoomsCount !=   TotalRooms |  savedItemsCount !=   TotalItems) {
      await sub_PrintWrapped( "Saved game does not match the current story file version.");
      return;
   }
   CurrentRoom = Math.round(  savedRoom );
   PlayerScore = Math.round(  savedScore );
   TurnCount = Math.round(  savedTurns );
   var i = 0;  /* INTEGER */ 
   var ___v8086727 = 0; ___l785196: for ( i=  1; (1 > 0) ? ( i <=  TotalRooms) : ( i >=  TotalRooms);  i+=1) { if (QB.halted()) { return; } ___v8086727++;   if (___v8086727 % 100 == 0) { await QB.autoLimit(); }
      pos2 = Math.round( (QB.func_InStr(  pos1,    payload,   "|")) );
      if ( pos2 ==   0) {
         fieldVal = (QB.func_Mid(  payload,    pos1));
         pos1 = Math.round( (QB.func_Len(  payload))  +  1 );
      } else {
         fieldVal = (QB.func_Mid(  payload,    pos1,    pos2 -  pos1));
         pos1 = Math.round(  pos2 +  1 );
      }
      QB.arrayValue(Rooms, [ i]).value .n = Math.round( (await func_GetCsvInt(  fieldVal,    1)) );
      QB.arrayValue(Rooms, [ i]).value .s = Math.round( (await func_GetCsvInt(  fieldVal,    2)) );
      QB.arrayValue(Rooms, [ i]).value .e = Math.round( (await func_GetCsvInt(  fieldVal,    3)) );
      QB.arrayValue(Rooms, [ i]).value .w = Math.round( (await func_GetCsvInt(  fieldVal,    4)) );
   } 
   var ___v2367710 = 0; ___l1962776: for ( i=  1; (1 > 0) ? ( i <=  TotalItems) : ( i >=  TotalItems);  i+=1) { if (QB.halted()) { return; } ___v2367710++;   if (___v2367710 % 100 == 0) { await QB.autoLimit(); }
      pos2 = Math.round( (QB.func_InStr(  pos1,    payload,   "|")) );
      if ( pos2 ==   0) {
         fieldVal = (QB.func_Mid(  payload,    pos1));
         pos1 = Math.round( (QB.func_Len(  payload))  +  1 );
      } else {
         fieldVal = (QB.func_Mid(  payload,    pos1,    pos2 -  pos1));
         pos1 = Math.round(  pos2 +  1 );
      }
      QB.arrayValue(Items, [ i]).value .location = Math.round( (await func_GetCsvInt(  fieldVal,    1)) );
      QB.arrayValue(Items, [ i]).value .isOpen = Math.round( (await func_GetCsvInt(  fieldVal,    2)) );
      QB.arrayValue(Items, [ i]).value .isLocked = Math.round( (await func_GetCsvInt(  fieldVal,    3)) );
      QB.arrayValue(Items, [ i]).value .isLit = Math.round( (await func_GetCsvInt(  fieldVal,    4)) );
      QB.arrayValue(Items, [ i]).value .item1Used = Math.round( (await func_GetCsvInt(  fieldVal,    5)) );
      QB.arrayValue(Items, [ i]).value .item2Used = Math.round( (await func_GetCsvInt(  fieldVal,    6)) );
      QB.arrayValue(Items, [ i]).value .triggered = Math.round( (await func_GetCsvInt(  fieldVal,    7)) );
      QB.arrayValue(Items, [ i]).value .pointsAwarded = Math.round( (await func_GetCsvInt(  fieldVal,    8)) );
   } 
   await sub_PrintWrapped( "Saved game restored!");
   await sub_PrintLog( "");
   await sub_LookRoom();
}
async function func_GetCsvInt(csvText/*STRING*/,targetIndex/*INTEGER*/) {
if (QB.halted()) { return; }; targetIndex = Math.round(targetIndex); 
var GetCsvInt = null;
/* implicit variables: */ 
   var p1 = 0;  /* INTEGER */ 
   var p2 = 0;  /* INTEGER */ 
   var count = 0;  /* INTEGER */ 
   var part = '';  /* STRING */ 
   p1 = Math.round(  1 );
   count = Math.round(  0 );
   var ___v293531 = 0; ___l6928664: do { if (QB.halted()) { return; }___v293531++;   if (___v293531 % 100 == 0) { await QB.autoLimit(); }
      count = Math.round(  count +  1 );
      p2 = Math.round( (QB.func_InStr(  p1,    csvText,   ",")) );
      if ( p2 ==   0) {
         part = (QB.func_Mid(  csvText,    p1));
         if ( count ==   targetIndex) {
            GetCsvInt = Math.round( (QB.func_Val(  part)) );
         } else {
            GetCsvInt = Math.round(  0 );
         }
         return GetCsvInt;
      } else {
         if ( count ==   targetIndex) {
            part = (QB.func_Mid(  csvText,    p1,    p2 -  p1));
            GetCsvInt = Math.round( (QB.func_Val(  part)) );
            return GetCsvInt;
         }
         p1 = Math.round(  p2 +  1 );
      }
   } while ((1));
return GetCsvInt;
}
async function func_ChooseGameFromCatalog() {
if (QB.halted()) { return; }; 
var ChooseGameFromCatalog = null;
/* implicit variables: */ 
   var fileNum = 0;  /* INTEGER */ 
   var rawLine = '';  /* STRING */ 
   var lineText = '';  /* STRING */ 
   var p1 = 0;  /* INTEGER */ 
   var p2 = 0;  /* INTEGER */ 
   TotalCatalogGames = Math.round(  0 );
   if ((await QB.func__FileExists( "games.txt")) ) {
      fileNum = Math.round( QB.func_FreeFile() );
      await QB.sub_Open("games.txt", QB.INPUT, fileNum);
      var ___v1198679 = 0; ___l5930740: while (~(QB.func_EOF(  fileNum))) { if (QB.halted()) { return; }___v1198679++;   if (___v1198679 % 100 == 0) { await QB.autoLimit(); }
         var ___v731166 = new Array(1); await QB.sub_LineInputFromFile(fileNum, ___v731166);  rawLine = ___v731166[0]; 
         lineText = (QB.func_LTrim( (QB.func_RTrim(  rawLine))));
         if ((QB.func_Len(  lineText))  > 0 & (QB.func_Left(  lineText,    1))  !=  "#" ) {
            p1 = Math.round( (QB.func_InStr(  lineText,   "|")) );
            if ( p1 > 0 &  TotalCatalogGames < MAX_GAMES) {
               TotalCatalogGames = Math.round(  TotalCatalogGames +  1 );
               QB.arrayValue(GameCatalog, [ TotalCatalogGames]).value .fileName = (QB.func_LTrim( (QB.func_RTrim( (QB.func_Left(  lineText,    p1 -  1))))));
               p2 = Math.round( (QB.func_InStr(  p1 +  1,    lineText,   "|")) );
               if ( p2 > 0) {
                  QB.arrayValue(GameCatalog, [ TotalCatalogGames]).value .title = (QB.func_LTrim( (QB.func_RTrim( (QB.func_Mid(  lineText,    p1 +  1,    p2 -  p1 -  1))))));
                  QB.arrayValue(GameCatalog, [ TotalCatalogGames]).value .tagline = (QB.func_LTrim( (QB.func_RTrim( (QB.func_Mid(  lineText,    p2 +  1))))));
               } else {
                  QB.arrayValue(GameCatalog, [ TotalCatalogGames]).value .title = (QB.func_LTrim( (QB.func_RTrim( (QB.func_Mid(  lineText,    p1 +  1))))));
                  QB.arrayValue(GameCatalog, [ TotalCatalogGames]).value .tagline = "";
               }
            }
         }
      }
      QB.sub_Close(fileNum);
   }
   if ( TotalCatalogGames ==   0) {
      if ((await QB.func__FileExists( "world.txt")) ) {
         ActiveWorldFile = "world.txt";
         ActiveGameTitle = "Text Adventure";
         ChooseGameFromCatalog = Math.round(  1 );
         return ChooseGameFromCatalog;
      } else {
         await sub_PrintHeaderSpacer();
         await sub_PrintWrapped( "ERROR: Could not find 'games.txt' or 'world.txt'.");
         ChooseGameFromCatalog = Math.round(  0 );
         return ChooseGameFromCatalog;
      }
   }
   var i = 0;  /* INTEGER */ 
   var choiceStr = '';  /* STRING */ 
   var choice = 0;  /* INTEGER */ 
   var ___v2970642 = 0; ___l499794: do { if (QB.halted()) { return; }___v2970642++;   if (___v2970642 % 100 == 0) { await QB.autoLimit(); }
      await sub_PrintHeaderSpacer();
      await QB.sub_Print(["=========================================="]);
      await QB.sub_Print(["        SELECT AN ADVENTURE TO PLAY       "]);
      await QB.sub_Print(["=========================================="]);
      await QB.sub_Print([""]);
      var ___v9446731 = 0; ___l9602898: for ( i=  1; (1 > 0) ? ( i <=  TotalCatalogGames) : ( i >=  TotalCatalogGames);  i+=1) { if (QB.halted()) { return; } ___v9446731++;   if (___v9446731 % 100 == 0) { await QB.autoLimit(); }
         await QB.sub_Print(["  ",QB.PREVENT_NEWLINE, (QB.func_LTrim( (QB.func_Str(  i)))),QB.PREVENT_NEWLINE, ". ",QB.PREVENT_NEWLINE, (QB.func_RTrim( QB.arrayValue(GameCatalog, [ i]).value .title))]);
         if ((QB.func_Len( (QB.func_RTrim( QB.arrayValue(GameCatalog, [ i]).value .tagline))))  > 0) {
            await sub_PrintWrapped( "     "  + (QB.func_RTrim( QB.arrayValue(GameCatalog, [ i]).value .tagline)));
         }
         await QB.sub_Print([""]);
      } 
      await QB.sub_Print(["  0. Exit"]);
      await QB.sub_Print([""]);
      choiceStr = (await func_GetPlayerInput( "Select game #:"));
      choice = Math.round( (QB.func_Val(  choiceStr)) );
      if ((QB.func_LTrim( (QB.func_RTrim(  choiceStr))))  ==  "0" ) {
         ChooseGameFromCatalog = Math.round(  0 );
         return ChooseGameFromCatalog;
      } else if ( choice >=  1 &  choice <=  TotalCatalogGames) {
         ActiveWorldFile = (QB.func_RTrim( QB.arrayValue(GameCatalog, [ choice]).value .fileName));
         ActiveGameTitle = (QB.func_RTrim( QB.arrayValue(GameCatalog, [ choice]).value .title));
         ChooseGameFromCatalog = Math.round(  1 );
         return ChooseGameFromCatalog;
      }
   } while ((1));
return ChooseGameFromCatalog;
}
async function sub_StartSelectedGame() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var keepPlayingThisTitle = 0;  /* INTEGER */ 
   keepPlayingThisTitle = Math.round(  1 );
   var ___v9618737 = 0; ___l5068431: while ( keepPlayingThisTitle ==   1) { if (QB.halted()) { return; }___v9618737++;   if (___v9618737 % 100 == 0) { await QB.autoLimit(); }
      await sub_StopRoomAudio();
      await sub_PrintHeaderSpacer();
      HistoryCount = Math.round(  0 );
      await sub_ResetWorldArrays();
      if ((await func_LoadWorld(  ActiveWorldFile))  ==   0) {
         await sub_PrintWrapped( "ERROR: Could not open '"  +  ActiveWorldFile + "'. Make sure the file exists in your folder.");
         var dummy = '';  /* STRING */ 
         dummy = (await func_GetPlayerInput( "Press Enter to return to game list:"));
         return;
      }
      await sub_ValidateWorld();
      await sub_PrintLog( "==========================================");
      await sub_PrintLog( "  "  + (QB.func_UCase(  ActiveGameTitle)));
      await sub_PrintLog( "==========================================");
      await sub_PrintWrapped( "Commands: HELP, SAVE, LOAD, SOUND, IMAGES, SCORE, HISTORY, NEW, GAMES.");
      await sub_PrintLog( "");
      await sub_LookRoom();
      var ___v3151653 = 0; ___l1096603: while ( GameRunning ==   1) { if (QB.halted()) { return; }___v3151653++;   if (___v3151653 % 100 == 0) { await QB.autoLimit(); }
         var rawInput = '';  /* STRING */ 
         await sub_PrintLog( "");
         rawInput = (await func_GetPlayerInput( "> "));
         rawInput = (QB.func_LTrim( (QB.func_RTrim(  rawInput))));
         if ((QB.func_Len(  rawInput))  > 0) {
            await sub_ParseCommand(  rawInput);
            if ( CurrentCmd.valid ==   1) {
               await sub_ExecuteCommand();
            }
         }
      }
      await sub_StopRoomAudio();
      if ( GameRunning ==   2) {
         keepPlayingThisTitle = Math.round(  1 );
      } else if ( GameRunning ==   3) {
         keepPlayingThisTitle = Math.round(  0 );
      } else {
         keepPlayingThisTitle = Math.round(  0 );
         AppRunning = Math.round(  0 );
      }
   }
}
async function sub_ResetWorldArrays() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   var emptyRoom = {title:'',desc:'',imgFile:'',bgmFile:'',n:0,s:0,e:0,w:0,isDark:0,defined:0};  /* ROOMTYPE */ 
   var emptyItem = {itemName:'',noun:'',adj:'',desc:'',location:0,canTake:0,isContainer:0,isOpen:0,isLocked:0,unlockKeyID:0,openMsg:'',openSfxFile:'',isLight:0,isLit:0,isNPC:0,talkMsg:'',afterTalkMsg:'',reqTriggerID:0,lockedMsg:'',triggerItemID:0,triggerItem2ID:0,item1Used:0,item2Used:0,partialMsg:'',triggerMsg:'',sfxFile:'',consumeItem:0,unlockDir:'',unlockRoomID:0,unlockTargetRoomID:0,revealItemID:0,triggered:0,isEdible:0,eatMsg:'',points:0,pointsAwarded:0,isWinTrigger:0,winMsg:'',defined:0};  /* ITEMTYPE */ 
   var ___v7811670 = 0; ___l1895559: for ( i=  1; (1 > 0) ? ( i <=  MAX_ROOMS) : ( i >=  MAX_ROOMS);  i+=1) { if (QB.halted()) { return; } ___v7811670++;   if (___v7811670 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(Rooms, [ i]).value =  emptyRoom;
   } 
   var ___v525742 = 0; ___l2994856: for ( i=  1; (1 > 0) ? ( i <=  MAX_ITEMS) : ( i >=  MAX_ITEMS);  i+=1) { if (QB.halted()) { return; } ___v525742++;   if (___v525742 % 100 == 0) { await QB.autoLimit(); }
      QB.arrayValue(Items, [ i]).value =  emptyItem;
   } 
}
async function sub_AwardPoints(pts/*INTEGER*/) {
if (QB.halted()) { return; }; pts = Math.round(pts); 
/* implicit variables: */ 
   if ( pts > 0) {
      PlayerScore = Math.round(  PlayerScore +  pts );
      await sub_PrintWrapped( "[+"  + (QB.func_LTrim( (QB.func_Str(  pts))))  + " points! Total Score: "  + (QB.func_LTrim( (QB.func_Str(  PlayerScore))))  + "/"  + (QB.func_LTrim( (QB.func_Str(  MaxScore))))  + "]");
   }
}
async function sub_ShowScore() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var rankTitle = '';  /* STRING */ 
   var pct = 0;  /* SINGLE */ 
   if ( MaxScore > 0) {
      pct = ( PlayerScore /  MaxScore)  *  100;
   } else {
      pct =  100;
   }
   if ( pct >=  100) {
      rankTitle = "Master Adventurer";
   } else if ( pct >=  75) {
      rankTitle = "Seasoned Explorer";
   } else if ( pct >=  40) {
      rankTitle = "Clever Treasure Hunter";
   } else if ( pct > 0) {
      rankTitle = "Novice Seeker";
   } else {
      rankTitle = "Beginner";
   }
   await sub_PrintWrapped( "Score: "  + (QB.func_LTrim( (QB.func_Str(  PlayerScore))))  + " out of "  + (QB.func_LTrim( (QB.func_Str(  MaxScore))))  + " possible points, in "  + (QB.func_LTrim( (QB.func_Str(  TurnCount))))  + " turn(s).");
   await sub_PrintWrapped( "Rank: "  +  rankTitle);
}
async function sub_TriggerVictory(customMsg/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   await sub_PlaySoundEffect( "" ,    3);
   await sub_PrintLog( "");
   await sub_PrintLog( "******************************************");
   await sub_PrintLog( "                 VICTORY!                 ");
   await sub_PrintLog( "******************************************");
   if ((QB.func_Len( (QB.func_LTrim( (QB.func_RTrim(  customMsg))))))  > 0) {
      await sub_PrintWrapped( (QB.func_RTrim(  customMsg)));
   } else {
      await sub_PrintWrapped( "You have completed the adventure!");
   }
   await sub_PrintLog( "");
   await sub_ShowScore();
   await sub_PrintLog( "");
   await sub_PrintWrapped( "Type NEW to replay, GAMES to pick another story, or QUIT to exit.");
}
async function sub_PrintLog(textLine/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   if (QB.func_Csrlin() >=  39) {
      if ( HasRoomImage ==   1) {
         QB.sub_Line(false,  0 ,   IMG_TOP_Y +  IMG_HEIGHT +  2, false,  WIN_W -  1 ,   WIN_H -  1,   (QB.func__RGB32(  12,    14,    18)) , 'BF', undefined);
         QB.sub_Locate(  14,    1);
      } else {
         QB.sub_Cls(undefined, undefined);
         QB.sub_Locate(  4,    1);
      }
   }
   await QB.sub_Print([ textLine]);
   await sub_AddHistoryLine(  textLine);
}
async function sub_AddHistoryLine(textLine/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   if ( HistoryCount < MAX_HISTORY) {
      HistoryCount = Math.round(  HistoryCount +  1 );
      QB.arrayValue(HistoryLog, [ HistoryCount]).value =  textLine;
   } else {
      var ___v6917726 = 0; ___l3066750: for ( i=  1; (1 > 0) ? ( i <=  MAX_HISTORY -  1) : ( i >=  MAX_HISTORY -  1);  i+=1) { if (QB.halted()) { return; } ___v6917726++;   if (___v6917726 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(HistoryLog, [ i]).value = QB.arrayValue(HistoryLog, [ i +  1]).value;
      } 
      QB.arrayValue(HistoryLog, [ MAX_HISTORY]).value =  textLine;
   }
}
async function sub_ShowHistory() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   if ( HistoryCount ==   0) {
      await QB.sub_Print(["(No history recorded yet.)"]);
      return;
   }
   var pageSize = 0;  /* INTEGER */ 
   var endIdx = 0;  /* INTEGER */ 
   var startIdx = 0;  /* INTEGER */ 
   var i = 0;  /* INTEGER */ 
   var nav = '';  /* STRING */ 
   pageSize = Math.round(  24 );
   endIdx = Math.round(  HistoryCount );
   var ___v7133573 = 0; ___l317799: do { if (QB.halted()) { return; }___v7133573++;   if (___v7133573 % 100 == 0) { await QB.autoLimit(); }
      await sub_PrintHeaderSpacer();
      startIdx = Math.round(  endIdx -  pageSize +  1 );
      if ( startIdx < 1) {
         startIdx = Math.round(  1 );
      }
      await QB.sub_Print(["--- STORY LOG (Lines ",QB.PREVENT_NEWLINE, (QB.func_LTrim( (QB.func_Str(  startIdx)))),QB.PREVENT_NEWLINE, "-",QB.PREVENT_NEWLINE, (QB.func_LTrim( (QB.func_Str(  endIdx)))),QB.PREVENT_NEWLINE, " of ",QB.PREVENT_NEWLINE, (QB.func_LTrim( (QB.func_Str(  HistoryCount)))),QB.PREVENT_NEWLINE, ") ---"]);
      var ___v8268084 = 0; ___l13278: for ( i=  startIdx; (1 > 0) ? ( i <=  endIdx) : ( i >=  endIdx);  i+=1) { if (QB.halted()) { return; } ___v8268084++;   if (___v8268084 % 100 == 0) { await QB.autoLimit(); }
         await QB.sub_Print([QB.arrayValue(HistoryLog, [ i]).value]);
      } 
      await QB.sub_Print(["------------------------------------------"]);
      nav = (QB.func_UCase( (QB.func_LTrim( (QB.func_RTrim( (await func_GetPlayerInput( "U=Older, D=Newer, X=Back:"))))))));
      if ( nav ==  "U"  |  nav ==  "UP"  |  nav ==  "P" ) {
         if ( startIdx > 1) {
            endIdx = Math.round(  startIdx -  1 );
         }
      } else if ( nav ==  "D"  |  nav ==  "DOWN"  |  nav ==  "N" ) {
         endIdx = Math.round(  endIdx +  pageSize );
         if ( endIdx > HistoryCount) {
            endIdx = Math.round(  HistoryCount );
         }
      } else {
         break ___l317799;
      }
   } while ((1));
   await sub_PrintHeaderSpacer();
   await sub_LookRoom();
}
async function sub_ValidateWorld() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var errorsFound = 0;  /* INTEGER */ 
   var i = 0;  /* INTEGER */ 
   var targetID = 0;  /* INTEGER */ 
   errorsFound = Math.round(  0 );
   if (QB.arrayValue(Rooms, [ 1]).value .defined ==   0) {
      await sub_PrintWrapped( "[VALIDATOR ERROR] Room ID 1 (starting room) is missing!");
      errorsFound = Math.round(  errorsFound +  1 );
   }
   if ( WinRoomID > 0) {
      if ( WinRoomID > TotalRooms | QB.arrayValue(Rooms, [ WinRoomID]).value .defined ==   0) {
         await sub_PrintWrapped( "[VALIDATOR ERROR] [GAME] WIN_ROOM points to missing Room "  + (QB.func_LTrim( (QB.func_Str(  WinRoomID))))  + ".");
         errorsFound = Math.round(  errorsFound +  1 );
      }
   }
   var ___v6205736 = 0; ___l2196902: for ( i=  1; (1 > 0) ? ( i <=  TotalRooms) : ( i >=  TotalRooms);  i+=1) { if (QB.halted()) { return; } ___v6205736++;   if (___v6205736 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(Rooms, [ i]).value .defined ==   1) {
         if ((QB.func_Len( (QB.func_RTrim( QB.arrayValue(Rooms, [ i]).value .title))))  ==   0) {
            await sub_PrintWrapped( "[VALIDATOR WARNING] Room "  + (QB.func_LTrim( (QB.func_Str(  i))))  + " has no TITLE.");
            errorsFound = Math.round(  errorsFound +  1 );
         }
         errorsFound = Math.round(  errorsFound + (await func_CheckExitLink(  i,   "NORTH" ,   QB.arrayValue(Rooms, [ i]).value .n)) );
         errorsFound = Math.round(  errorsFound + (await func_CheckExitLink(  i,   "SOUTH" ,   QB.arrayValue(Rooms, [ i]).value .s)) );
         errorsFound = Math.round(  errorsFound + (await func_CheckExitLink(  i,   "EAST" ,   QB.arrayValue(Rooms, [ i]).value .e)) );
         errorsFound = Math.round(  errorsFound + (await func_CheckExitLink(  i,   "WEST" ,   QB.arrayValue(Rooms, [ i]).value .w)) );
      }
   } 
   var ___v2188060 = 0; ___l1168370: for ( i=  1; (1 > 0) ? ( i <=  TotalItems) : ( i >=  TotalItems);  i+=1) { if (QB.halted()) { return; } ___v2188060++;   if (___v2188060 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(Items, [ i]).value .defined ==   1) {
         if ((QB.func_Len( (QB.func_RTrim( QB.arrayValue(Items, [ i]).value .noun))))  ==   0) {
            await sub_PrintWrapped( "[VALIDATOR ERROR] Item "  + (QB.func_LTrim( (QB.func_Str(  i))))  + " has no NOUN.");
            errorsFound = Math.round(  errorsFound +  1 );
         }
         if (QB.arrayValue(Items, [ i]).value .location > 0) {
            if (QB.arrayValue(Items, [ i]).value .location > TotalRooms | QB.arrayValue(Rooms, [QB.arrayValue(Items, [ i]).value .location]).value .defined ==   0) {
               await sub_PrintWrapped( "[VALIDATOR ERROR] Item "  + (QB.func_LTrim( (QB.func_Str(  i))))  + " ("  + (QB.func_RTrim( QB.arrayValue(Items, [ i]).value .itemName))  + ") is in non-existent Room "  + (QB.func_LTrim( (QB.func_Str( QB.arrayValue(Items, [ i]).value .location))))  + ".");
               errorsFound = Math.round(  errorsFound +  1 );
            }
         } else if (QB.arrayValue(Items, [ i]).value .location < 0 & QB.arrayValue(Items, [ i]).value .location > - 9000) {
            targetID = Math.round( (QB.func_Abs( QB.arrayValue(Items, [ i]).value .location)) );
            if ( targetID > TotalItems | QB.arrayValue(Items, [ targetID]).value .defined ==   0) {
               await sub_PrintWrapped( "[VALIDATOR ERROR] Item "  + (QB.func_LTrim( (QB.func_Str(  i))))  + " is inside non-existent Container "  + (QB.func_LTrim( (QB.func_Str(  targetID))))  + ".");
               errorsFound = Math.round(  errorsFound +  1 );
            }
         }
         if (QB.arrayValue(Items, [ i]).value .unlockKeyID > 0) {
            targetID = Math.round( QB.arrayValue(Items, [ i]).value .unlockKeyID );
            if ( targetID > TotalItems | QB.arrayValue(Items, [ targetID]).value .defined ==   0) {
               await sub_PrintWrapped( "[VALIDATOR ERROR] Item "  + (QB.func_LTrim( (QB.func_Str(  i))))  + " requires missing KEYID "  + (QB.func_LTrim( (QB.func_Str(  targetID))))  + ".");
               errorsFound = Math.round(  errorsFound +  1 );
            }
         }
         if (QB.arrayValue(Items, [ i]).value .reqTriggerID > 0) {
            targetID = Math.round( QB.arrayValue(Items, [ i]).value .reqTriggerID );
            if ( targetID > TotalItems | QB.arrayValue(Items, [ targetID]).value .defined ==   0) {
               await sub_PrintWrapped( "[VALIDATOR ERROR] Item "  + (QB.func_LTrim( (QB.func_Str(  i))))  + " has missing REQ_TRIGGER "  + (QB.func_LTrim( (QB.func_Str(  targetID))))  + ".");
               errorsFound = Math.round(  errorsFound +  1 );
            }
         }
         if (QB.arrayValue(Items, [ i]).value .triggerItemID > 0) {
            targetID = Math.round( QB.arrayValue(Items, [ i]).value .triggerItemID );
            if ( targetID > TotalItems | QB.arrayValue(Items, [ targetID]).value .defined ==   0) {
               await sub_PrintWrapped( "[VALIDATOR ERROR] Item "  + (QB.func_LTrim( (QB.func_Str(  i))))  + " has missing TRIGGER_ITEM "  + (QB.func_LTrim( (QB.func_Str(  targetID))))  + ".");
               errorsFound = Math.round(  errorsFound +  1 );
            }
         }
         if (QB.arrayValue(Items, [ i]).value .triggerItem2ID > 0) {
            targetID = Math.round( QB.arrayValue(Items, [ i]).value .triggerItem2ID );
            if ( targetID > TotalItems | QB.arrayValue(Items, [ targetID]).value .defined ==   0) {
               await sub_PrintWrapped( "[VALIDATOR ERROR] Item "  + (QB.func_LTrim( (QB.func_Str(  i))))  + " has missing TRIGGER_ITEM2 "  + (QB.func_LTrim( (QB.func_Str(  targetID))))  + ".");
               errorsFound = Math.round(  errorsFound +  1 );
            }
         }
         if (QB.arrayValue(Items, [ i]).value .unlockRoomID > 0) {
            targetID = Math.round( QB.arrayValue(Items, [ i]).value .unlockRoomID );
            if ( targetID > TotalRooms | QB.arrayValue(Rooms, [ targetID]).value .defined ==   0) {
               await sub_PrintWrapped( "[VALIDATOR ERROR] Item "  + (QB.func_LTrim( (QB.func_Str(  i))))  + " unlocks missing UNLOCK_ROOM "  + (QB.func_LTrim( (QB.func_Str(  targetID))))  + ".");
               errorsFound = Math.round(  errorsFound +  1 );
            }
         }
         if (QB.arrayValue(Items, [ i]).value .unlockTargetRoomID > 0) {
            targetID = Math.round( QB.arrayValue(Items, [ i]).value .unlockTargetRoomID );
            if ( targetID > TotalRooms | QB.arrayValue(Rooms, [ targetID]).value .defined ==   0) {
               await sub_PrintWrapped( "[VALIDATOR ERROR] Item "  + (QB.func_LTrim( (QB.func_Str(  i))))  + " has missing UNLOCK_TARGET_ROOM "  + (QB.func_LTrim( (QB.func_Str(  targetID))))  + ".");
               errorsFound = Math.round(  errorsFound +  1 );
            }
         }
         if (QB.arrayValue(Items, [ i]).value .revealItemID > 0) {
            targetID = Math.round( QB.arrayValue(Items, [ i]).value .revealItemID );
            if ( targetID > TotalItems | QB.arrayValue(Items, [ targetID]).value .defined ==   0) {
               await sub_PrintWrapped( "[VALIDATOR ERROR] Item "  + (QB.func_LTrim( (QB.func_Str(  i))))  + " reveals missing REVEAL_ITEM "  + (QB.func_LTrim( (QB.func_Str(  targetID))))  + ".");
               errorsFound = Math.round(  errorsFound +  1 );
            }
         }
      }
   } 
   if ( errorsFound > 0) {
      await sub_PrintWrapped( "--- Validation finished with "  + (QB.func_LTrim( (QB.func_Str(  errorsFound))))  + " issue(s). ---");
      await sub_PrintLog( "");
   }
}
async function func_CheckExitLink(roomID/*INTEGER*/,dirName/*STRING*/,destID/*INTEGER*/) {
if (QB.halted()) { return; }; roomID = Math.round(roomID); destID = Math.round(destID); 
var CheckExitLink = null;
/* implicit variables: */ 
   if ( destID ==   0) {
      CheckExitLink = Math.round(  0 );
      return CheckExitLink;
   }
   if ( destID < 0 |  destID > TotalRooms | QB.arrayValue(Rooms, [ destID]).value .defined ==   0) {
      await sub_PrintWrapped( "[VALIDATOR ERROR] Room "  + (QB.func_LTrim( (QB.func_Str(  roomID))))  + " "  +  dirName + " exit points to missing Room "  + (QB.func_LTrim( (QB.func_Str(  destID))))  + ".");
      CheckExitLink = Math.round(  1 );
   } else {
      CheckExitLink = Math.round(  0 );
   }
return CheckExitLink;
}
async function func_LoadWorld(filename/*STRING*/) {
if (QB.halted()) { return; }; 
var LoadWorld = null;
/* implicit variables: */ 
   if ((await QB.func__FileExists(  filename))  ==   0) {
      LoadWorld = Math.round(  0 );
      return LoadWorld;
   }
   GameRunning = Math.round(  1 );
   CurrentRoom = Math.round(  1 );
   TotalRooms = Math.round(  0 );
   TotalItems = Math.round(  0 );
   PlayerScore = Math.round(  0 );
   MaxScore = Math.round(  0 );
   TurnCount = Math.round(  0 );
   WinRoomID = Math.round(  0 );
   GlobalWinMsg = "";
   var fileNum = 0;  /* INTEGER */ 
   var rawLine = '';  /* STRING */ 
   var lineText = '';  /* STRING */ 
   var mode = '';  /* STRING */ 
   var activeID = 0;  /* INTEGER */ 
   var colonPos = 0;  /* INTEGER */ 
   var keyName = '';  /* STRING */ 
   var valText = '';  /* STRING */ 
   mode = "";
   activeID = Math.round(  0 );
   fileNum = Math.round( QB.func_FreeFile() );
   await QB.sub_Open(filename, QB.INPUT, fileNum);
   var ___v1920088 = 0; ___l781213: while (~(QB.func_EOF(  fileNum))) { if (QB.halted()) { return; }___v1920088++;   if (___v1920088 % 100 == 0) { await QB.autoLimit(); }
      var ___v2123458 = new Array(1); await QB.sub_LineInputFromFile(fileNum, ___v2123458);  rawLine = ___v2123458[0]; 
      lineText = (QB.func_LTrim( (QB.func_RTrim(  rawLine))));
      if ((QB.func_Len(  lineText))  > 0 & (QB.func_Left(  lineText,    1))  !=  "#" ) {
         if ((QB.func_UCase(  lineText))  ==  "[GAME]" ) {
            mode = "GAME";
            activeID = Math.round(  0 );
         } else if ((QB.func_UCase(  lineText))  ==  "[ROOM]" ) {
            mode = "ROOM";
            activeID = Math.round(  0 );
         } else if ((QB.func_UCase(  lineText))  ==  "[ITEM]" ) {
            mode = "ITEM";
            activeID = Math.round(  0 );
         } else {
            colonPos = Math.round( (QB.func_InStr(  lineText,   ":")) );
            if ( colonPos > 0) {
               keyName = (QB.func_UCase( (QB.func_LTrim( (QB.func_RTrim( (QB.func_Left(  lineText,    colonPos -  1))))))));
               valText = (QB.func_LTrim( (QB.func_RTrim( (QB.func_Mid(  lineText,    colonPos +  1))))));
               if ( mode ==  "GAME" ) {
                  ___v2643608: { var ___v7528362 =  keyName; 
                     if (___v7528362 == "TITLE") {___v5183001: { 
                     ActiveGameTitle =  valText;
                     } } else if (___v7528362 == "WIN_ROOM") {___v8284426: { 
                     WinRoomID = Math.round( (QB.func_Val(  valText)) );
                     } } else if (___v7528362 == "WIN_MSG") {___v3696339: { 
                     GlobalWinMsg =  valText;
                   }  } } 
               } else if ( mode ==  "ROOM" ) {
                  if ( keyName ==  "ID" ) {
                     activeID = Math.round( (QB.func_Val(  valText)) );
                     if ( activeID < 1 |  activeID > MAX_ROOMS) {
                        await sub_PrintWrapped( "[LOADER ERROR] Room ID "  + (QB.func_LTrim( (QB.func_Str(  activeID))))  + " out of range (1-"  + (QB.func_LTrim( (QB.func_Str(  MAX_ROOMS))))  + ").");
                     } else {
                        if (QB.arrayValue(Rooms, [ activeID]).value .defined ==   1) {
                           await sub_PrintWrapped( "[LOADER WARNING] Duplicate Room ID "  + (QB.func_LTrim( (QB.func_Str(  activeID))))  + " found!");
                        }
                        QB.arrayValue(Rooms, [ activeID]).value .defined = Math.round(  1 );
                        if ( activeID > TotalRooms) {
                           TotalRooms = Math.round(  activeID );
                        }
                     }
                  } else if ( activeID >=  1 &  activeID <=  MAX_ROOMS) {
                     ___v1910613: { var ___v2687041 =  keyName; 
                        if (___v2687041 == "TITLE") {___v27859: { 
                        QB.arrayValue(Rooms, [ activeID]).value .title =  valText;
                        } } else if (___v2687041 == "DESC") {___v5187230: { 
                        QB.arrayValue(Rooms, [ activeID]).value .desc =  valText;
                        } } else if (___v2687041 == "IMG"  || ___v2687041 ==   "IMAGE") {___v550793: { 
                        QB.arrayValue(Rooms, [ activeID]).value .imgFile =  valText;
                        } } else if (___v2687041 == "SOUND"  || ___v2687041 ==   "BGM"  || ___v2687041 ==   "MUSIC") {___v3810077: { 
                        QB.arrayValue(Rooms, [ activeID]).value .bgmFile =  valText;
                        } } else if (___v2687041 == "NORTH"  || ___v2687041 ==   "N") {___v357299: { 
                        QB.arrayValue(Rooms, [ activeID]).value .n = Math.round( (QB.func_Val(  valText)) );
                        } } else if (___v2687041 == "SOUTH"  || ___v2687041 ==   "S") {___v8615415: { 
                        QB.arrayValue(Rooms, [ activeID]).value .s = Math.round( (QB.func_Val(  valText)) );
                        } } else if (___v2687041 == "EAST"  || ___v2687041 ==   "E") {___v9516727: { 
                        QB.arrayValue(Rooms, [ activeID]).value .e = Math.round( (QB.func_Val(  valText)) );
                        } } else if (___v2687041 == "WEST"  || ___v2687041 ==   "W") {___v1660812: { 
                        QB.arrayValue(Rooms, [ activeID]).value .w = Math.round( (QB.func_Val(  valText)) );
                        } } else if (___v2687041 == "DARK") {___v5059488: { 
                        QB.arrayValue(Rooms, [ activeID]).value .isDark = Math.round( (QB.func_Val(  valText)) );
                      }  } } 
                  }
               } else if ( mode ==  "ITEM" ) {
                  if ( keyName ==  "ID" ) {
                     activeID = Math.round( (QB.func_Val(  valText)) );
                     if ( activeID < 1 |  activeID > MAX_ITEMS) {
                        await sub_PrintWrapped( "[LOADER ERROR] Item ID "  + (QB.func_LTrim( (QB.func_Str(  activeID))))  + " out of range (1-"  + (QB.func_LTrim( (QB.func_Str(  MAX_ITEMS))))  + ").");
                     } else {
                        if (QB.arrayValue(Items, [ activeID]).value .defined ==   1) {
                           await sub_PrintWrapped( "[LOADER WARNING] Duplicate Item ID "  + (QB.func_LTrim( (QB.func_Str(  activeID))))  + " found!");
                        }
                        QB.arrayValue(Items, [ activeID]).value .defined = Math.round(  1 );
                        if ( activeID > TotalItems) {
                           TotalItems = Math.round(  activeID );
                        }
                     }
                  } else if ( activeID >=  1 &  activeID <=  MAX_ITEMS) {
                     ___v7915529: { var ___v2245664 =  keyName; 
                        if (___v2245664 == "NAME") {___v1095753: { 
                        QB.arrayValue(Items, [ activeID]).value .itemName =  valText;
                        } } else if (___v2245664 == "NOUN") {___v5360622: { 
                        QB.arrayValue(Items, [ activeID]).value .noun = (QB.func_UCase(  valText));
                        } } else if (___v2245664 == "ADJ") {___v8024389: { 
                        QB.arrayValue(Items, [ activeID]).value .adj = (QB.func_UCase(  valText));
                        } } else if (___v2245664 == "DESC") {___v3032967: { 
                        QB.arrayValue(Items, [ activeID]).value .desc =  valText;
                        } } else if (___v2245664 == "LOC"  || ___v2245664 ==   "LOCATION") {___v882600: { 
                        QB.arrayValue(Items, [ activeID]).value .location = Math.round( (QB.func_Val(  valText)) );
                        } } else if (___v2245664 == "TAKE"  || ___v2245664 ==   "CANTAKE") {___v3082602: { 
                        QB.arrayValue(Items, [ activeID]).value .canTake = Math.round( (QB.func_Val(  valText)) );
                        } } else if (___v2245664 == "CONTAINER") {___v6110892: { 
                        QB.arrayValue(Items, [ activeID]).value .isContainer = Math.round( (QB.func_Val(  valText)) );
                        } } else if (___v2245664 == "OPEN") {___v7516135: { 
                        QB.arrayValue(Items, [ activeID]).value .isOpen = Math.round( (QB.func_Val(  valText)) );
                        } } else if (___v2245664 == "LOCKED") {___v3705068: { 
                        QB.arrayValue(Items, [ activeID]).value .isLocked = Math.round( (QB.func_Val(  valText)) );
                        } } else if (___v2245664 == "KEYID") {___v8299279: { 
                        QB.arrayValue(Items, [ activeID]).value .unlockKeyID = Math.round( (QB.func_Val(  valText)) );
                        } } else if (___v2245664 == "OPEN_MSG") {___v1908614: { 
                        QB.arrayValue(Items, [ activeID]).value .openMsg =  valText;
                        } } else if (___v2245664 == "OPEN_SFX") {___v8279706: { 
                        QB.arrayValue(Items, [ activeID]).value .openSfxFile =  valText;
                        } } else if (___v2245664 == "LIGHT") {___v9444140: { 
                        QB.arrayValue(Items, [ activeID]).value .isLight = Math.round( (QB.func_Val(  valText)) );
                        } } else if (___v2245664 == "LIT") {___v9492710: { 
                        QB.arrayValue(Items, [ activeID]).value .isLit = Math.round( (QB.func_Val(  valText)) );
                        } } else if (___v2245664 == "NPC") {___v5596389: { 
                        QB.arrayValue(Items, [ activeID]).value .isNPC = Math.round( (QB.func_Val(  valText)) );
                        } } else if (___v2245664 == "TALK") {___v7912182: { 
                        QB.arrayValue(Items, [ activeID]).value .talkMsg =  valText;
                        } } else if (___v2245664 == "AFTER_TALK") {___v959311: { 
                        QB.arrayValue(Items, [ activeID]).value .afterTalkMsg =  valText;
                        } } else if (___v2245664 == "REQ_TRIGGER") {___v6209402: { 
                        QB.arrayValue(Items, [ activeID]).value .reqTriggerID = Math.round( (QB.func_Val(  valText)) );
                        } } else if (___v2245664 == "LOCKED_MSG") {___v4159691: { 
                        QB.arrayValue(Items, [ activeID]).value .lockedMsg =  valText;
                        } } else if (___v2245664 == "TRIGGER_ITEM") {___v8582140: { 
                        QB.arrayValue(Items, [ activeID]).value .triggerItemID = Math.round( (QB.func_Val(  valText)) );
                        } } else if (___v2245664 == "TRIGGER_ITEM2") {___v2369846: { 
                        QB.arrayValue(Items, [ activeID]).value .triggerItem2ID = Math.round( (QB.func_Val(  valText)) );
                        } } else if (___v2245664 == "PARTIAL_MSG") {___v4216568: { 
                        QB.arrayValue(Items, [ activeID]).value .partialMsg =  valText;
                        } } else if (___v2245664 == "TRIGGER_MSG") {___v5921883: { 
                        QB.arrayValue(Items, [ activeID]).value .triggerMsg =  valText;
                        } } else if (___v2245664 == "SFX"  || ___v2245664 ==   "SOUND") {___v8444489: { 
                        QB.arrayValue(Items, [ activeID]).value .sfxFile =  valText;
                        } } else if (___v2245664 == "CONSUME") {___v9836021: { 
                        QB.arrayValue(Items, [ activeID]).value .consumeItem = Math.round( (QB.func_Val(  valText)) );
                        } } else if (___v2245664 == "UNLOCK_DIR") {___v3158374: { 
                        QB.arrayValue(Items, [ activeID]).value .unlockDir = (QB.func_UCase( (QB.func_Left(  valText,    1))));
                        } } else if (___v2245664 == "UNLOCK_ROOM") {___v7575471: { 
                        QB.arrayValue(Items, [ activeID]).value .unlockRoomID = Math.round( (QB.func_Val(  valText)) );
                        } } else if (___v2245664 == "UNLOCK_TARGET_ROOM") {___v546714: { 
                        QB.arrayValue(Items, [ activeID]).value .unlockTargetRoomID = Math.round( (QB.func_Val(  valText)) );
                        } } else if (___v2245664 == "REVEAL_ITEM") {___v4840382: { 
                        QB.arrayValue(Items, [ activeID]).value .revealItemID = Math.round( (QB.func_Val(  valText)) );
                        } } else if (___v2245664 == "EDIBLE") {___v6712186: { 
                        QB.arrayValue(Items, [ activeID]).value .isEdible = Math.round( (QB.func_Val(  valText)) );
                        } } else if (___v2245664 == "EAT_MSG") {___v3713350: { 
                        QB.arrayValue(Items, [ activeID]).value .eatMsg =  valText;
                        } } else if (___v2245664 == "POINTS") {___v4235128: { 
                        QB.arrayValue(Items, [ activeID]).value .points = Math.round( (QB.func_Val(  valText)) );
                        MaxScore = Math.round(  MaxScore + (QB.func_Val(  valText)) );
                        } } else if (___v2245664 == "WIN") {___v9968987: { 
                        QB.arrayValue(Items, [ activeID]).value .isWinTrigger = Math.round( (QB.func_Val(  valText)) );
                        } } else if (___v2245664 == "WIN_MSG") {___v5244827: { 
                        QB.arrayValue(Items, [ activeID]).value .winMsg =  valText;
                      }  } } 
                  }
               }
            }
         }
      }
   }
   QB.sub_Close(fileNum);
   if ( TotalRooms > 0) {
      LoadWorld = Math.round(  1 );
   } else {
      LoadWorld = Math.round(  0 );
   }
return LoadWorld;
}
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
   bar.style.alignItems = "center";
   bar.style.gap = "2px";
   bar.style.padding = "4px";
   bar.style.backgroundColor = "#111111";
   bar.style.borderBottom = "1px solid #444";
   CmdBtn = (await Dom.func_Create( "button" ,    bar,   "Cmd"));
   CmdBtn.style.flex = "1.3";
   CmdBtn.style.fontSize = "13px";
   CmdBtn.style.padding = "8px 2px";
   CmdBtn.style.borderRadius = "5px";
   CmdBtn.style.border = "1px solid #4caf50";
   CmdBtn.style.backgroundColor = "#1b5e20";
   CmdBtn.style.color = "#ffffff";
   CmdBtn.style.fontWeight = "bold";
   CmdBtn.style.cursor = "pointer";
   await Dom.sub_Event(  CmdBtn,   "click" ,    sub_OnMobilePromptTap);
   await sub_CreateQuickBtn(  bar,   "N");
   await Dom.sub_Event(  TempBtn,   "click" ,    sub_OnQuickN);
   await sub_CreateQuickBtn(  bar,   "S");
   await Dom.sub_Event(  TempBtn,   "click" ,    sub_OnQuickS);
   await sub_CreateQuickBtn(  bar,   "E");
   await Dom.sub_Event(  TempBtn,   "click" ,    sub_OnQuickE);
   await sub_CreateQuickBtn(  bar,   "W");
   await Dom.sub_Event(  TempBtn,   "click" ,    sub_OnQuickW);
   await sub_CreateQuickBtn(  bar,   "Look");
   await Dom.sub_Event(  TempBtn,   "click" ,    sub_OnQuickLook);
   await sub_CreateQuickBtn(  bar,   "Inv");
   await Dom.sub_Event(  TempBtn,   "click" ,    sub_OnQuickInv);
   await sub_CreateQuickBtn(  bar,   "New");
   await Dom.sub_Event(  TempBtn,   "click" ,    sub_OnQuickNew);
   await sub_CreateQuickBtn(  bar,   "Games");
   await Dom.sub_Event(  TempBtn,   "click" ,    sub_OnQuickGames);
}
async function sub_CreateQuickBtn(parent/*OBJECT*/,label/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   TempBtn = (await Dom.func_Create( "button" ,    parent,    label));
   TempBtn.style.flex = "1";
   TempBtn.style.fontSize = "12px";
   TempBtn.style.padding = "8px 1px";
   TempBtn.style.borderRadius = "5px";
   TempBtn.style.border = "1px solid #555";
   TempBtn.style.backgroundColor = "#263238";
   TempBtn.style.color = "#eceff1";
   TempBtn.style.fontWeight = "bold";
   TempBtn.style.cursor = "pointer";
}
async function sub_SendQuickCmd(cmdText/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   if ( IsSubPrompt ==   0) {
      SubmittedText =  cmdText;
      InputReady = Math.round(  1 );
   }
}
async function sub_OnQuickN(event/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   await sub_SendQuickCmd( "NORTH");
}
async function sub_OnQuickS(event/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   await sub_SendQuickCmd( "SOUTH");
}
async function sub_OnQuickE(event/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   await sub_SendQuickCmd( "EAST");
}
async function sub_OnQuickW(event/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   await sub_SendQuickCmd( "WEST");
}
async function sub_OnQuickLook(event/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   await sub_SendQuickCmd( "LOOK");
}
async function sub_OnQuickInv(event/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   await sub_SendQuickCmd( "INVENTORY");
}
async function sub_OnQuickNew(event/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   await sub_SendQuickCmd( "NEW");
}
async function sub_OnQuickGames(event/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   await sub_SendQuickCmd( "GAMES");
}
async function sub_OnMobilePromptTap(event/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var ans = '';  /* STRING */ 
   ans = (await Dom.func_Prompt(  CurrentPrompt,   ""));
   if ((QB.func_Len( (QB.func_LTrim( (QB.func_RTrim(  ans))))))  > 0) {
      SubmittedText =  ans;
      InputReady = Math.round(  1 );
   }
}
async function func_GetPlayerInput(promptText/*STRING*/) {
if (QB.halted()) { return; }; 
var GetPlayerInput = null;
/* implicit variables: */ 
   await QB.sub_Print([ promptText,QB.PREVENT_NEWLINE]);
   CurrentPrompt =  promptText;
   if ( promptText ==  "> " ) {
      IsSubPrompt = Math.round(  0 );
      CurrentPrompt = "Enter command (TAKE, LOOK, USE X ON Y, SAVE, LOAD, SOUND, IMAGES):";
      CmdBtn.innerText = "Cmd";
   } else {
      IsSubPrompt = Math.round(  1 );
      CmdBtn.innerText = "Ans";
   }
   InputReady = Math.round(  0 );
   SubmittedText = "";
   var ___v9061123 = 0; ___l8860056: while ( InputReady ==   0) { if (QB.halted()) { return; }___v9061123++;   if (___v9061123 % 100 == 0) { await QB.autoLimit(); }
      await QB.sub__Limit(  30);
   }
   IsSubPrompt = Math.round(  0 );
   CmdBtn.innerText = "Cmd";
   await QB.sub_Print([ SubmittedText]);
   if ( promptText ==  "> " ) {
      await sub_AddHistoryLine(  promptText +  SubmittedText);
   }
   GetPlayerInput =  SubmittedText;
return GetPlayerInput;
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
   var ___v968821 = 0; ___l7192662: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  cleanText))) : ( i >= (QB.func_Len(  cleanText)));  i+=1) { if (QB.halted()) { return; } ___v968821++;   if (___v968821 % 100 == 0) { await QB.autoLimit(); }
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
   if ( CurrentCmd.verb ==  "TALK"  &  tokenCount >=  3 & QB.arrayValue(tokens, [ 2]).value  ==  "TO" ) {
      var ___v1187419 = 0; ___l2003016: for ( i=  2; (1 > 0) ? ( i <=  tokenCount -  1) : ( i >=  tokenCount -  1);  i+=1) { if (QB.halted()) { return; } ___v1187419++;   if (___v1187419 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(tokens, [ i]).value = QB.arrayValue(tokens, [ i +  1]).value;
      } 
      tokenCount = Math.round(  tokenCount -  1 );
   }
   var prepIndex = 0;  /* INTEGER */ 
   prepIndex = Math.round(  0 );
   var ___v5598645 = 0; ___l8648248: for ( i=  2; (1 > 0) ? ( i <=  tokenCount) : ( i >=  tokenCount);  i+=1) { if (QB.halted()) { return; } ___v5598645++;   if (___v5598645 % 100 == 0) { await QB.autoLimit(); }
      if ((await func_IsPreposition( QB.arrayValue(tokens, [ i]).value))  ==   1) {
         prepIndex = Math.round(  i );
         CurrentCmd.prep = QB.arrayValue(tokens, [ i]).value;
         break ___l8648248;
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
async function func_IsItemAccessible(itemID/*INTEGER*/) {
if (QB.halted()) { return; }; itemID = Math.round(itemID); 
var IsItemAccessible = null;
/* implicit variables: */ 
   var locID = 0;  /* INTEGER */ 
   locID = Math.round( QB.arrayValue(Items, [ itemID]).value .location );
   if ( locID ==   0 |  locID ==   CurrentRoom) {
      IsItemAccessible = Math.round(  1 );
      return IsItemAccessible;
   }
   if ( locID < 0 &  locID > - 9000) {
      var parentID = 0;  /* INTEGER */ 
      parentID = Math.round( (QB.func_Abs(  locID)) );
      if ( parentID <=  TotalItems) {
         if (QB.arrayValue(Items, [ parentID]).value .isOpen ==   1) {
            if (QB.arrayValue(Items, [ parentID]).value .location ==   CurrentRoom | QB.arrayValue(Items, [ parentID]).value .location ==   0) {
               IsItemAccessible = Math.round(  1 );
               return IsItemAccessible;
            }
         }
      }
   }
   IsItemAccessible = Math.round(  0 );
return IsItemAccessible;
}
async function func_ResolveItem(targetNoun/*STRING*/,targetAdj/*STRING*/) {
if (QB.halted()) { return; }; 
var ResolveItem = null;
/* implicit variables: */ 
   var matches = QB.initArray([{l: 1,u: MAX_ITEMS}], 0);  /* INTEGER */ 
   var matchCount = 0;  /* INTEGER */ 
   var i = 0;  /* INTEGER */ 
   matchCount = Math.round(  0 );
   var ___v2294313 = 0; ___l3623797: for ( i=  1; (1 > 0) ? ( i <=  TotalItems) : ( i >=  TotalItems);  i+=1) { if (QB.halted()) { return; } ___v2294313++;   if (___v2294313 % 100 == 0) { await QB.autoLimit(); }
      if ((await func_IsItemAccessible(  i))  ==   1) {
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
   var ___v506980 = 0; ___l9919851: for ( i=  1; (1 > 0) ? ( i <=  matchCount) : ( i >=  matchCount);  i+=1) { if (QB.halted()) { return; } ___v506980++;   if (___v506980 % 100 == 0) { await QB.autoLimit(); }
      await sub_PrintLog( "  "  + (QB.func_LTrim( (QB.func_Str(  i))))  + ". "  + (QB.func_RTrim( QB.arrayValue(Items, [QB.arrayValue(matches, [ i]).value]).value .itemName)));
   } 
   await sub_PrintLog( "  0. Cancel");
   var choiceStr = '';  /* STRING */ 
   var choice = 0;  /* INTEGER */ 
   choiceStr = (await func_GetPlayerInput( "Enter number (1-"  + (QB.func_LTrim( (QB.func_Str(  matchCount))))  + "):"));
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
   var confirmStr = '';  /* STRING */ 
   ___v985931: { var ___v5229358 =  CurrentCmd.verb; 
      if (___v5229358 == "SOUND") {___v5820094: { 
      if ( SoundEnabled ==   1) {
         SoundEnabled = Math.round(  0 );
         await sub_StopRoomAudio();
         await sub_PrintWrapped( "Sound and music turned OFF.");
      } else {
         SoundEnabled = Math.round(  1 );
         await sub_PrintWrapped( "Sound and music turned ON.");
         await sub_PlayRoomAudio(  CurrentRoom);
      }
      return;
      } } else if (___v5229358 == "IMAGES") {___v9380960: { 
      if ( ImagesEnabled ==   1) {
         ImagesEnabled = Math.round(  0 );
         await sub_PrintWrapped( "Room illustrations turned OFF.");
      } else {
         ImagesEnabled = Math.round(  1 );
         await sub_PrintWrapped( "Room illustrations turned ON.");
      }
      await sub_LookRoom();
      return;
      } } else if (___v5229358 == "SAVE") {___v1383297: { 
      await sub_SaveGame();
      return;
      } } else if (___v5229358 == "LOAD") {___v6696478: { 
      await sub_LoadGame();
      return;
      } } else if (___v5229358 == "NEW") {___v8671363: { 
      confirmStr = (QB.func_UCase( (QB.func_LTrim( (QB.func_RTrim( (await func_GetPlayerInput( "Restart current game? (Y/N):"))))))));
      if ( confirmStr ==  "Y"  |  confirmStr ==  "YES" ) {
         GameRunning = Math.round(  2 );
      }
      return;
      } } else if (___v5229358 == "GAMES") {___v3378422: { 
      confirmStr = (QB.func_UCase( (QB.func_LTrim( (QB.func_RTrim( (await func_GetPlayerInput( "Return to game selection menu? (Y/N):"))))))));
      if ( confirmStr ==  "Y"  |  confirmStr ==  "YES" ) {
         GameRunning = Math.round(  3 );
      }
      return;
      } } else if (___v5229358 == "SCORE") {___v4237103: { 
      await sub_ShowScore();
      return;
      } } else if (___v5229358 == "HISTORY") {___v6096486: { 
      await sub_ShowHistory();
      return;
      } } else if (___v5229358 == "HELP") {___v9087062: { 
      await sub_PrintWrapped( "Commands: LOOK, EXAMINE [item], TAKE [item], DROP [item], EAT [item], LIGHT [lamp], UNLOCK [item] WITH [key], OPEN [item], USE [item] ON [target], GIVE [item] TO [npc], TALK TO [npc], INVENTORY, SAVE, LOAD, SOUND, IMAGES, SCORE, HISTORY, NEW, GAMES, N, S, E, W, QUIT");
      return;
      } } else if (___v5229358 == "QUIT") {___v8784156: { 
      GameRunning = Math.round(  0 );
      return;
    }  } } 
   TurnCount = Math.round(  TurnCount +  1 );
   ___v1999065: { var ___v561406 =  CurrentCmd.verb; 
      if (___v561406 == "LOOK") {___v9252861: { 
      if ( CurrentCmd.item1ID > 0) {
         await sub_PrintWrapped( (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .desc)));
         if (QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .isContainer ==   1 & QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .isOpen ==   1) {
            await sub_ListContainerContents(  CurrentCmd.item1ID);
         }
      } else {
         await sub_LookRoom();
      }
      } } else if (___v561406 == "NORTH"  || ___v561406 ==   "N") {___v7166154: { 
      await sub_MovePlayer( QB.arrayValue(Rooms, [ CurrentRoom]).value .n);
      } } else if (___v561406 == "SOUTH"  || ___v561406 ==   "S") {___v1277227: { 
      await sub_MovePlayer( QB.arrayValue(Rooms, [ CurrentRoom]).value .s);
      } } else if (___v561406 == "EAST"  || ___v561406 ==   "E") {___v4766153: { 
      await sub_MovePlayer( QB.arrayValue(Rooms, [ CurrentRoom]).value .e);
      } } else if (___v561406 == "WEST"  || ___v561406 ==   "W") {___v8707944: { 
      await sub_MovePlayer( QB.arrayValue(Rooms, [ CurrentRoom]).value .w);
      } } else if (___v561406 == "TAKE") {___v8031864: { 
      if ( CurrentCmd.item1ID ==   0) {
         await sub_PrintWrapped( "Take what?");
      } else if (QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .location ==   0) {
         await sub_PrintWrapped( "You already have the "  + (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .itemName))  + ".");
      } else if (QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .canTake ==   0) {
         await sub_PrintWrapped( "You can't take the "  + (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .itemName))  + ".");
      } else {
         QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .location = Math.round(  0 );
         await sub_PrintWrapped( "Taken: "  + (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .itemName))  + ".");
         if (QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .points > 0 & QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .pointsAwarded ==   0) {
            QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .pointsAwarded = Math.round(  1 );
            await sub_AwardPoints( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .points);
         }
      }
      } } else if (___v561406 == "DROP") {___v3487226: { 
      if ( CurrentCmd.item1ID ==   0) {
         await sub_PrintWrapped( "Drop what?");
      } else if (QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .location !=   0) {
         await sub_PrintWrapped( "You aren't carrying that.");
      } else {
         QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .location = Math.round(  CurrentRoom );
         await sub_PrintWrapped( "Dropped: "  + (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .itemName))  + ".");
      }
      } } else if (___v561406 == "EAT") {___v6214768: { 
      if ( CurrentCmd.item1ID ==   0) {
         await sub_PrintWrapped( "Eat or drink what?");
      } else if (QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .location !=   0) {
         await sub_PrintWrapped( "You aren't carrying the "  + (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .itemName))  + ".");
      } else if (QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .isEdible ==   0) {
         await sub_PrintWrapped( "You can't consume the "  + (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .itemName))  + ".");
      } else {
         QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .location = Math.round(  - 9999 );
         await sub_PlaySoundEffect( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .sfxFile,    1);
         if ((QB.func_Len( (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .eatMsg))))  > 0) {
            await sub_PrintWrapped( (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .eatMsg)));
         } else {
            await sub_PrintWrapped( "You consume the "  + (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .itemName))  + ".");
         }
      }
      } } else if (___v561406 == "LIGHT") {___v2626260: { 
      if ( CurrentCmd.item1ID ==   0) {
         await sub_PrintWrapped( "Light what?");
      } else if (QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .isLight ==   0) {
         await sub_PrintWrapped( "You can't light that.");
      } else if (QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .isLit ==   1) {
         await sub_PrintWrapped( "The "  + (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .itemName))  + " is already lit.");
      } else {
         QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .isLit = Math.round(  1 );
         await sub_PlaySoundEffect( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .sfxFile,    1);
         await sub_PrintWrapped( "You light the "  + (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .itemName))  + ". It casts a warm glow.");
         if (QB.arrayValue(Rooms, [ CurrentRoom]).value .isDark ==   1) {
            await sub_LookRoom();
         }
      }
      } } else if (___v561406 == "EXTINGUISH") {___v3984435: { 
      if ( CurrentCmd.item1ID ==   0) {
         await sub_PrintWrapped( "Extinguish what?");
      } else if (QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .isLight ==   0 | QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .isLit ==   0) {
         await sub_PrintWrapped( "That isn't lit.");
      } else {
         QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .isLit = Math.round(  0 );
         await sub_PrintWrapped( "You extinguish the "  + (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .itemName))  + ".");
      }
      } } else if (___v561406 == "UNLOCK") {___v5006956: { 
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
         await sub_PlaySoundEffect( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .openSfxFile,    1);
         await sub_PrintWrapped( "Click! You unlocked the "  + (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .itemName))  + ".");
      } else {
         await sub_PrintWrapped( "The "  + (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item2ID]).value .itemName))  + " doesn't fit.");
      }
      } } else if (___v561406 == "OPEN") {___v6023253: { 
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
         await sub_PlaySoundEffect( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .openSfxFile,    1);
         if ((QB.func_Len( (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .openMsg))))  > 0) {
            await sub_PrintWrapped( (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .openMsg)));
         } else {
            await sub_PrintWrapped( "You open the "  + (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .itemName))  + ".");
         }
         await sub_ListContainerContents(  CurrentCmd.item1ID);
      }
      } } else if (___v561406 == "TALK") {___v2597776: { 
      if ( CurrentCmd.item1ID ==   0) {
         await sub_PrintWrapped( "Talk to whom?");
      } else if (QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .isNPC ==   0) {
         await sub_PrintWrapped( "You get no response from the "  + (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .itemName))  + ".");
      } else if (QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .triggered ==   1 & (QB.func_Len( (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .afterTalkMsg))))  > 0) {
         await sub_PrintWrapped( (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .afterTalkMsg)));
      } else {
         await sub_PrintWrapped( (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .talkMsg)));
      }
      } } else if (___v561406 == "GIVE") {___v8378968: { 
      if ( CurrentCmd.item1ID ==   0 |  CurrentCmd.item2ID ==   0) {
         await sub_PrintWrapped( "Specify what to give and to whom (e.g., GIVE TROWEL TO CARETAKER).");
      } else if (QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .location !=   0) {
         await sub_PrintWrapped( "You aren't carrying the "  + (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .itemName))  + ".");
      } else if (QB.arrayValue(Items, [ CurrentCmd.item2ID]).value .isNPC ==   0) {
         await sub_PrintWrapped( "You can't give things to the "  + (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item2ID]).value .itemName))  + ".");
      } else {
         await sub_AttemptPuzzleInteraction(  CurrentCmd.item2ID,    CurrentCmd.item1ID,    1);
      }
      } } else if (___v561406 == "USE") {___v1396109: { 
      if ( CurrentCmd.item1ID ==   0 |  CurrentCmd.item2ID ==   0) {
         await sub_PrintWrapped( "Specify how to use it (e.g., USE RUBY ON GRATE).");
      } else if (QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .location !=   0) {
         await sub_PrintWrapped( "You aren't carrying the "  + (QB.func_RTrim( QB.arrayValue(Items, [ CurrentCmd.item1ID]).value .itemName))  + ".");
      } else {
         await sub_AttemptPuzzleInteraction(  CurrentCmd.item2ID,    CurrentCmd.item1ID,    0);
      }
      } } else if (___v561406 == "INVENTORY") {___v637532: { 
      await sub_ShowInventory();
      } } else { ___v9909723: { 
      await sub_PrintWrapped( "I don't understand the verb '"  + (QB.func_LCase(  CurrentCmd.verb))  + "'.");
    }  } } 
}
async function sub_AttemptPuzzleInteraction(targetID/*INTEGER*/,usedItemID/*INTEGER*/,isGift/*INTEGER*/) {
if (QB.halted()) { return; }; targetID = Math.round(targetID); usedItemID = Math.round(usedItemID); isGift = Math.round(isGift); 
/* implicit variables: */ 
   if (QB.arrayValue(Items, [ targetID]).value .triggered ==   1) {
      if ( isGift ==   1) {
         await sub_PrintWrapped( "The "  + (QB.func_RTrim( QB.arrayValue(Items, [ targetID]).value .itemName))  + " politely declines.");
      } else {
         await sub_PrintWrapped( "Nothing further happens.");
      }
      return;
   }
   var reqID = 0;  /* INTEGER */ 
   reqID = Math.round( QB.arrayValue(Items, [ targetID]).value .reqTriggerID );
   if ( reqID > 0 &  reqID <=  TotalItems) {
      if (QB.arrayValue(Items, [ reqID]).value .triggered ==   0) {
         if ((QB.func_Len( (QB.func_RTrim( QB.arrayValue(Items, [ targetID]).value .lockedMsg))))  > 0) {
            await sub_PrintWrapped( (QB.func_RTrim( QB.arrayValue(Items, [ targetID]).value .lockedMsg)));
         } else {
            await sub_PrintWrapped( "It doesn't seem ready yet—something else must be done first.");
         }
         return;
      }
   }
   var matchedSlot = 0;  /* INTEGER */ 
   matchedSlot = Math.round(  0 );
   if (QB.arrayValue(Items, [ targetID]).value .triggerItemID ==   usedItemID & QB.arrayValue(Items, [ targetID]).value .item1Used ==   0) {
      matchedSlot = Math.round(  1 );
   } else if (QB.arrayValue(Items, [ targetID]).value .triggerItem2ID ==   usedItemID & QB.arrayValue(Items, [ targetID]).value .item2Used ==   0) {
      matchedSlot = Math.round(  2 );
   }
   if ( matchedSlot ==   0) {
      if ( isGift ==   1) {
         await sub_PrintWrapped( "The "  + (QB.func_RTrim( QB.arrayValue(Items, [ targetID]).value .itemName))  + " politely declines.");
      } else {
         await sub_PrintWrapped( "Nothing happens.");
      }
      return;
   }
   if ( matchedSlot ==   1) {
      QB.arrayValue(Items, [ targetID]).value .item1Used = Math.round(  1 );
   }
   if ( matchedSlot ==   2) {
      QB.arrayValue(Items, [ targetID]).value .item2Used = Math.round(  1 );
   }
   if (QB.arrayValue(Items, [ targetID]).value .consumeItem ==   1 &  usedItemID > 0) {
      QB.arrayValue(Items, [ usedItemID]).value .location = Math.round(  - 9999 );
   }
   if (QB.arrayValue(Items, [ targetID]).value .triggerItem2ID > 0) {
      if (QB.arrayValue(Items, [ targetID]).value .item1Used ==   0 | QB.arrayValue(Items, [ targetID]).value .item2Used ==   0) {
         await sub_PlaySoundEffect( QB.arrayValue(Items, [ targetID]).value .sfxFile,    1);
         if ((QB.func_Len( (QB.func_RTrim( QB.arrayValue(Items, [ targetID]).value .partialMsg))))  > 0) {
            await sub_PrintWrapped( (QB.func_RTrim( QB.arrayValue(Items, [ targetID]).value .partialMsg)));
         } else {
            await sub_PrintWrapped( "That works, but something else is still needed to complete it.");
         }
         return;
      }
   }
   await sub_CompletePuzzle(  targetID);
}
async function sub_CompletePuzzle(targetID/*INTEGER*/) {
if (QB.halted()) { return; }; targetID = Math.round(targetID); 
/* implicit variables: */ 
   QB.arrayValue(Items, [ targetID]).value .triggered = Math.round(  1 );
   await sub_PlaySoundEffect( QB.arrayValue(Items, [ targetID]).value .sfxFile,    2);
   if ((QB.func_Len( (QB.func_RTrim( QB.arrayValue(Items, [ targetID]).value .triggerMsg))))  > 0) {
      await sub_PrintWrapped( (QB.func_RTrim( QB.arrayValue(Items, [ targetID]).value .triggerMsg)));
   } else {
      await sub_PrintWrapped( "Something shifts nearby!");
   }
   if (QB.arrayValue(Items, [ targetID]).value .points > 0 & QB.arrayValue(Items, [ targetID]).value .pointsAwarded ==   0) {
      QB.arrayValue(Items, [ targetID]).value .pointsAwarded = Math.round(  1 );
      await sub_AwardPoints( QB.arrayValue(Items, [ targetID]).value .points);
   }
   if (QB.arrayValue(Items, [ targetID]).value .unlockRoomID > 0) {
      var roomToModify = 0;  /* INTEGER */ 
      roomToModify = Math.round(  CurrentRoom );
      if (QB.arrayValue(Items, [ targetID]).value .unlockTargetRoomID > 0 & QB.arrayValue(Items, [ targetID]).value .unlockTargetRoomID <=  TotalRooms) {
         roomToModify = Math.round( QB.arrayValue(Items, [ targetID]).value .unlockTargetRoomID );
      }
      ___v5489768: { var ___v5478771 = (QB.func_RTrim( QB.arrayValue(Items, [ targetID]).value .unlockDir)); 
         if (___v5478771 == "N") {___v4677356: { 
         QB.arrayValue(Rooms, [ roomToModify]).value .n = Math.round( QB.arrayValue(Items, [ targetID]).value .unlockRoomID );
         } } else if (___v5478771 == "S") {___v1327849: { 
         QB.arrayValue(Rooms, [ roomToModify]).value .s = Math.round( QB.arrayValue(Items, [ targetID]).value .unlockRoomID );
         } } else if (___v5478771 == "E") {___v3111601: { 
         QB.arrayValue(Rooms, [ roomToModify]).value .e = Math.round( QB.arrayValue(Items, [ targetID]).value .unlockRoomID );
         } } else if (___v5478771 == "W") {___v9429657: { 
         QB.arrayValue(Rooms, [ roomToModify]).value .w = Math.round( QB.arrayValue(Items, [ targetID]).value .unlockRoomID );
       }  } } 
   }
   var revID = 0;  /* INTEGER */ 
   revID = Math.round( QB.arrayValue(Items, [ targetID]).value .revealItemID );
   if ( revID >=  1 &  revID <=  TotalItems) {
      QB.arrayValue(Items, [ revID]).value .location = Math.round(  CurrentRoom );
      await sub_PrintWrapped( "(A "  + (QB.func_RTrim( QB.arrayValue(Items, [ revID]).value .itemName))  + " is now here!)");
   }
   if (QB.arrayValue(Items, [ targetID]).value .isWinTrigger ==   1) {
      await sub_TriggerVictory( (QB.func_RTrim( QB.arrayValue(Items, [ targetID]).value .winMsg)));
   }
}
async function func_HasActiveLight() {
if (QB.halted()) { return; }; 
var HasActiveLight = null;
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   var ___v7377666 = 0; ___l4842554: for ( i=  1; (1 > 0) ? ( i <=  TotalItems) : ( i >=  TotalItems);  i+=1) { if (QB.halted()) { return; } ___v7377666++;   if (___v7377666 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(Items, [ i]).value .isLight ==   1 & QB.arrayValue(Items, [ i]).value .isLit ==   1) {
         if (QB.arrayValue(Items, [ i]).value .location ==   0 | QB.arrayValue(Items, [ i]).value .location ==   CurrentRoom) {
            HasActiveLight = Math.round(  1 );
            return HasActiveLight;
         }
      }
   } 
   HasActiveLight = Math.round(  0 );
return HasActiveLight;
}
async function sub_ListContainerContents(containerID/*INTEGER*/) {
if (QB.halted()) { return; }; containerID = Math.round(containerID); 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   var count = 0;  /* INTEGER */ 
   count = Math.round(  0 );
   var ___v9195389 = 0; ___l7825921: for ( i=  1; (1 > 0) ? ( i <=  TotalItems) : ( i >=  TotalItems);  i+=1) { if (QB.halted()) { return; } ___v9195389++;   if (___v9195389 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(Items, [ i]).value .location ==   - containerID) {
         if ( count ==   0) {
            await sub_PrintLog( "Inside it contains:");
         }
         await sub_PrintLog( "  - A "  + (QB.func_RTrim( QB.arrayValue(Items, [ i]).value .itemName)));
         count = Math.round(  count +  1 );
      }
   } 
   if ( count ==   0) {
      await sub_PrintLog( "  (It is empty)");
   }
}
async function sub_LookRoom() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   var foundAny = 0;  /* INTEGER */ 
   await sub_PlayRoomAudio(  CurrentRoom);
   if (QB.arrayValue(Rooms, [ CurrentRoom]).value .isDark ==   1 & await func_HasActiveLight() ==   0) {
      await sub_RenderRoomIllustration(  CurrentRoom,    1);
      await sub_PrintLog( "--- Pitch Dark ---");
      await sub_PrintWrapped( "It is pitch black! You can't see a thing without a lit light source.");
      return;
   }
   await sub_RenderRoomIllustration(  CurrentRoom,    0);
   await sub_PrintLog( "--- "  + (QB.func_RTrim( QB.arrayValue(Rooms, [ CurrentRoom]).value .title))  + " ---");
   await sub_PrintWrapped( (QB.func_RTrim( QB.arrayValue(Rooms, [ CurrentRoom]).value .desc)));
   foundAny = Math.round(  0 );
   var ___v3125702 = 0; ___l6319283: for ( i=  1; (1 > 0) ? ( i <=  TotalItems) : ( i >=  TotalItems);  i+=1) { if (QB.halted()) { return; } ___v3125702++;   if (___v3125702 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(Items, [ i]).value .location ==   CurrentRoom) {
         if ( foundAny ==   0) {
            await sub_PrintLog( "You see here:");
            foundAny = Math.round(  1 );
         }
         await sub_PrintLog( "  - "  + (QB.func_RTrim( QB.arrayValue(Items, [ i]).value .itemName)));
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
      if ( WinRoomID > 0 &  CurrentRoom ==   WinRoomID) {
         await sub_TriggerVictory(  GlobalWinMsg);
      }
   }
}
async function sub_ShowInventory() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   var count = 0;  /* INTEGER */ 
   count = Math.round(  0 );
   await sub_PrintLog( "You are carrying:");
   var ___v1635720 = 0; ___l2547145: for ( i=  1; (1 > 0) ? ( i <=  TotalItems) : ( i >=  TotalItems);  i+=1) { if (QB.halted()) { return; } ___v1635720++;   if (___v1635720 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(Items, [ i]).value .location ==   0) {
         if (QB.arrayValue(Items, [ i]).value .isLight ==   1 & QB.arrayValue(Items, [ i]).value .isLit ==   1) {
            await sub_PrintLog( "  - "  + (QB.func_RTrim( QB.arrayValue(Items, [ i]).value .itemName))  + " (lit)");
         } else {
            await sub_PrintLog( "  - "  + (QB.func_RTrim( QB.arrayValue(Items, [ i]).value .itemName)));
         }
         count = Math.round(  count +  1 );
      }
   } 
   if ( count ==   0) {
      await sub_PrintLog( "  (Nothing)");
   }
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
   var ___v1460751 = 0; ___l1686279: while ((QB.func_Len(  remaining))  > maxWidth) { if (QB.halted()) { return; }___v1460751++;   if (___v1460751 % 100 == 0) { await QB.autoLimit(); }
      cutPos = Math.round(  0 );
      var ___v3999795 = 0; ___l6733892: for ( i=  maxWidth; ( - 1 > 0) ? ( i <=  1) : ( i >=  1);  i+= - 1) { if (QB.halted()) { return; } ___v3999795++;   if (___v3999795 % 100 == 0) { await QB.autoLimit(); }
         if ((QB.func_Mid(  remaining,    i,    1))  ==  " " ) {
            cutPos = Math.round(  i );
            break ___l6733892;
         }
      } 
      if ( cutPos ==   0) {
         await sub_PrintLog( (QB.func_Left(  remaining,    maxWidth)));
         remaining = (QB.func_LTrim( (QB.func_Mid(  remaining,    maxWidth +  1))));
      } else {
         await sub_PrintLog( (QB.func_Left(  remaining,    cutPos -  1)));
         remaining = (QB.func_LTrim( (QB.func_Mid(  remaining,    cutPos +  1))));
      }
   }
   if ((QB.func_Len(  remaining))  > 0) {
      await sub_PrintLog(  remaining);
   }
}
async function func_NormalizeVerb(v/*STRING*/) {
if (QB.halted()) { return; }; 
var NormalizeVerb = null;
/* implicit variables: */ 
   ___v8875123: { var ___v2321104 =  v; 
      if (___v2321104 == "GET"  || ___v2321104 ==   "GRAB"  || ___v2321104 ==   "PICK") {___v9034233: { 
      NormalizeVerb = "TAKE";
      } } else if (___v2321104 == "EXAMINE"  || ___v2321104 ==   "X"  || ___v2321104 ==   "INSPECT"  || ___v2321104 ==   "READ"  || ___v2321104 ==   "L") {___v5968401: { 
      NormalizeVerb = "LOOK";
      } } else if (___v2321104 == "I"  || ___v2321104 ==   "INV") {___v2306401: { 
      NormalizeVerb = "INVENTORY";
      } } else if (___v2321104 == "AUDIO"  || ___v2321104 ==   "MUTE"  || ___v2321104 ==   "SFX"  || ___v2321104 ==   "MUSIC") {___v3745893: { 
      NormalizeVerb = "SOUND";
      } } else if (___v2321104 == "GFX"  || ___v2321104 ==   "ART"  || ___v2321104 ==   "PICTURES") {___v2441943: { 
      NormalizeVerb = "IMAGES";
      } } else if (___v2321104 == "RESTORE"  || ___v2321104 ==   "RESUME") {___v4185213: { 
      NormalizeVerb = "LOAD";
      } } else if (___v2321104 == "RESTART"  || ___v2321104 ==   "RESET") {___v4836138: { 
      NormalizeVerb = "NEW";
      } } else if (___v2321104 == "SWITCH"  || ___v2321104 ==   "SELECT"  || ___v2321104 ==   "MENU"  || ___v2321104 ==   "CATALOG") {___v7116151: { 
      NormalizeVerb = "GAMES";
      } } else if (___v2321104 == "POINTS"  || ___v2321104 ==   "RANK"  || ___v2321104 ==   "STATS") {___v1952748: { 
      NormalizeVerb = "SCORE";
      } } else if (___v2321104 == "LOG"  || ___v2321104 ==   "SCROLL"  || ___v2321104 ==   "BACK") {___v9288051: { 
      NormalizeVerb = "HISTORY";
      } } else if (___v2321104 == "SPEAK"  || ___v2321104 ==   "ASK"  || ___v2321104 ==   "CHAT") {___v1121866: { 
      NormalizeVerb = "TALK";
      } } else if (___v2321104 == "OFFER"  || ___v2321104 ==   "HAND") {___v5976256: { 
      NormalizeVerb = "GIVE";
      } } else if (___v2321104 == "DRINK"  || ___v2321104 ==   "CONSUME"  || ___v2321104 ==   "SWALLOW") {___v4720581: { 
      NormalizeVerb = "EAT";
      } } else if (___v2321104 == "IGNITE"  || ___v2321104 ==   "BURN") {___v5440120: { 
      NormalizeVerb = "LIGHT";
      } } else if (___v2321104 == "SNUFF"  || ___v2321104 ==   "DOUSE") {___v1798958: { 
      NormalizeVerb = "EXTINGUISH";
      } } else if (___v2321104 == "EXIT"  || ___v2321104 ==   "BYE") {___v9045077: { 
      NormalizeVerb = "QUIT";
      } } else { ___v2713823: { 
      NormalizeVerb =  v;
    }  } } 
return NormalizeVerb;
}
async function func_IsPreposition(w/*STRING*/) {
if (QB.halted()) { return; }; 
var IsPreposition = null;
/* implicit variables: */ 
   ___v832869: { var ___v2361271 =  w; 
      if (___v2361271 == "IN"  || ___v2361271 ==   "INTO"  || ___v2361271 ==   "ON"  || ___v2361271 ==   "ONTO"  || ___v2361271 ==   "WITH"  || ___v2361271 ==   "USING"  || ___v2361271 ==   "TO"  || ___v2361271 ==   "AT"  || ___v2361271 ==   "UNDER") {___v5051253: { 
      IsPreposition = Math.round(  1 );
      } } else { ___v7871563: { 
      IsPreposition = Math.round(  0 );
    }  } } 
return IsPreposition;
}

}