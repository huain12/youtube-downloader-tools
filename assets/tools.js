
/* VidScope parsing logic — pure functions, unit-tested with Node.
   No downloading: these tools only read public metadata / build official embeds. */
(function(global){
'use strict';
var ID_RE=/^[A-Za-z0-9_-]{11}$/;
var CHANNEL_RE=/^UC[A-Za-z0-9_-]{22}$/;
function clean(s){return (s==null?'':String(s)).trim();}
function parseVideoId(input){
  var s=clean(input); if(!s)return null;
  if(ID_RE.test(s))return s;
  var m;
  /* youtu.be/ID, /shorts/ID, /live/ID, /embed/ID, /v/ID, /clip/ handled below */
  m=s.match(/(?:youtu\.be\/|\/(?:shorts|live|embed|v)\/)([A-Za-z0-9_-]{11})(?![A-Za-z0-9_-])/);
  if(m)return m[1];
  m=s.match(/[?&]v=([A-Za-z0-9_-]{11})(?![A-Za-z0-9_-])/);
  if(m&&/youtube(-nocookie)?\.com/.test(s))return m[1];
  return null;
}
function parsePlaylistId(input){
  var s=clean(input); if(!s)return null;
  var m=s.match(/[?&]list=([A-Za-z0-9_-]{10,})/);
  if(m)return m[1];
  if(/^(PL|UU|LL|FL|OLAK5uy_|RD|WL|TL)[A-Za-z0-9_-]{8,}$/.test(s))return s;
  return null;
}
function parseChannel(input){
  var s=clean(input); if(!s)return null;
  if(CHANNEL_RE.test(s))return {type:'id',id:s};
  if(/^@[A-Za-z0-9._-]{3,30}$/.test(s))return {type:'handle',handle:s};
  var m=s.match(/\/channel\/(UC[A-Za-z0-9_-]{22})(?![A-Za-z0-9_-])/);
  if(m)return {type:'id',id:m[1]};
  m=s.match(/youtube\.com\/(@[A-Za-z0-9._-]{3,30})/);
  if(m)return {type:'handle',handle:m[1]};
  m=s.match(/youtube\.com\/(c|user)\/([A-Za-z0-9._-]{1,60})/);
  if(m)return {type:'legacy',kind:m[1],name:m[2]};
  var vid=parseVideoId(s);
  if(vid)return {type:'video',videoId:vid};
  return null;
}
function watchUrl(id){return 'https://www.youtube.com/watch?v='+id;}
function playlistUrl(id){return 'https://www.youtube.com/playlist?list='+id;}
function channelUrl(id){return 'https://www.youtube.com/channel/'+id;}
function buildEmbed(o){
  o=o||{};
  var id=o.videoId, host=o.privacy?'www.youtube-nocookie.com':'www.youtube.com';
  var params=[];
  if(o.autoplay){params.push('autoplay=1');params.push('mute=1');}
  var start=parseInt(o.start,10);
  if(start>0)params.push('start='+start);
  params.push('rel='+(o.rel?'1':'0'));
  var src='https://'+host+'/embed/'+id+'?'+params.join('&');
  var title=(o.title||'YouTube video player').replace(/"/g,'&quot;');
  return '<div style="position:relative;padding-top:56.25%;height:0;overflow:hidden;max-width:100%">\n'
    +'  <iframe src="'+src+'" title="'+title+'" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0" '
    +'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" '
    +'referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe>\n</div>';
}
function embedSrc(o){
  var host=o.privacy?'www.youtube-nocookie.com':'www.youtube.com';
  var p=[]; if(o.autoplay){p.push('autoplay=1');p.push('mute=1');}
  var st=parseInt(o.start,10); if(st>0)p.push('start='+st);
  p.push('rel='+(o.rel?'1':'0'));
  return 'https://'+host+'/embed/'+o.videoId+'?'+p.join('&');
}
function oembedUrl(videoId){
  return 'https://noembed.com/embed?url='+encodeURIComponent(watchUrl(videoId));
}
var api={parseVideoId:parseVideoId,parsePlaylistId:parsePlaylistId,parseChannel:parseChannel,
  watchUrl:watchUrl,playlistUrl:playlistUrl,channelUrl:channelUrl,buildEmbed:buildEmbed,
  embedSrc:embedSrc,oembedUrl:oembedUrl};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
global.VidScope=api;
})(typeof window!=='undefined'?window:globalThis);
