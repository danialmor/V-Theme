/* VERTEX Theme: versioned, opt-in design system extension. */
(function(root){
  'use strict';
  var VERSION='1.0.0', KEY='vertex.design.v1';
  var choices={
    template:[['flat','Flat admin','Solid surfaces, dense information'],['glass','Glass workspace','Translucent cards and soft hierarchy'],['minimal','Minimal content','Clean surfaces and simplified grouping']],
    layout:[['sidebar','Sidebar dashboard','Persistent primary navigation'],['topbar','Top navigation','Horizontal navigation, wide content'],['stacked','Mobile stack','Single-column content and bottom navigation']],
    density:[['compact','Compact','8 px spacing · 38 px actions'],['comfortable','Comfortable','12 px spacing · 42 px actions'],['touch','Touch first','16 px spacing · 48 px actions']],
    icons:[['outline','Outline','1.6 px stroke, round ends'],['rounded','Rounded','2 px stroke, soft ends'],['bold','Bold outline','2.4 px stroke, square ends']]
  };
  var defaults={schema:1,template:'flat',layout:'sidebar',density:'compact',icons:'outline'};
  function validate(p){if(!p||p.schema!==1)throw Error('Unsupported design profile.');var out={schema:1};Object.keys(choices).forEach(function(k){if(!choices[k].some(function(x){return x[0]===p[k]}))throw Error('Unknown '+k+' value.');out[k]=p[k]});return out}
  function same(a,b){return JSON.stringify(a)===JSON.stringify(b)}
  function cleanState(s){try{return {current:validate(s.current),history:Array.isArray(s.history)?s.history.slice(-20).map(validate):[]}}catch(e){return {current:validate(defaults),history:[]}}}
  var state={current:validate(defaults),history:[]};try{var raw=root.localStorage&&root.localStorage.getItem(KEY);if(raw)state=cleanState(JSON.parse(raw))}catch(e){}
  function persist(){try{if(root.localStorage){root.localStorage.setItem(KEY,JSON.stringify(state));return true}}catch(e){}return false}
  function current(){return validate(state.current)}
  function change(p){p=validate(p);if(!same(state.current,p)){state.history.push(current());state.history=state.history.slice(-20);state.current=p;persist()}return current()}
  function undo(){if(state.history.length){state.current=state.history.pop();persist()}return current()}
  function apply(element,p){p=validate(p||current());Object.keys(choices).forEach(function(k){element.setAttribute('data-vd-'+k,p[k])});return p}
  var api={version:VERSION,choices:choices,defaults:validate(defaults),validate:validate,current:current,change:change,undo:undo,canUndo:function(){return state.history.length>0},history:function(){return state.history.map(validate)},reset:function(){return change(defaults)},apply:apply,json:function(p){return JSON.stringify(validate(p||current()),null,2)}};
  root.ThemeDesign=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
