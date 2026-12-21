var Z0=Object.create,Xn=Object.defineProperty,J0=Object.getOwnPropertyDescriptor,Q0=Object.getOwnPropertyNames,Y0=Object.getPrototypeOf,ev=Object.prototype.hasOwnProperty,Co=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,n)=>(typeof require<"u"?require:t)[n]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),I=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(s){throw n=[s],s}},H=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},Ir=(e,t)=>{for(var n in t)Xn(e,n,{get:t[n],enumerable:!0})},Oh=(e,t,n,s)=>{if(t&&typeof t=="object"||typeof t=="function")for(let l of Q0(t))!ev.call(e,l)&&l!==n&&Xn(e,l,{get:()=>t[l],enumerable:!(s=J0(t,l))||s.enumerable});return e},Q=(e,t,n)=>(n=e!=null?Z0(Y0(e)):{},Oh(!e||!e.__esModule?Xn(n,"default",{value:e,enumerable:!0}):n,e)),cn=e=>Oh(Xn({},"__esModule",{value:!0}),e),Ar,vt,Dt,Is,Eh,Ph=I(()=>{"use strict";Ar=new Map,vt=[],Dt=(e,t,n)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let s=Ar.get(e);if(s===void 0)Ar.set(e,{backend:t,priority:n});else{if(s.priority>n)return;if(s.priority===n&&s.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${n}`)}if(n>=0){let l=vt.indexOf(e);l!==-1&&vt.splice(l,1);for(let u=0;u<vt.length;u++)if(Ar.get(vt[u]).priority<=n){vt.splice(u,0,e);return}vt.push(e)}return}throw new TypeError("not a valid backend")},Is=async e=>{let t=Ar.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let n=!!t.initPromise;try{return n||(t.initPromise=t.backend.init(e)),await t.initPromise,t.initialized=!0,t.backend}catch(s){return n||(t.error=`${s}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},Eh=async e=>{let t=e.executionProviders||[],n=t.map(o=>typeof o=="string"?o:o.name),s=n.length===0?vt:n,l,u=[],d=new Set;for(let o of s){let r=await Is(o);typeof r=="string"?u.push({name:o,err:r}):(l||(l=r),l===r&&d.add(o))}if(!l)throw new Error(`no available backend found. ERR: ${u.map(o=>`[${o.name}] ${o.err}`).join(", ")}`);for(let{name:o,err:r}of u)n.includes(o)&&console.warn(`removing requested execution provider "${o}" from session options because it is not available: ${r}`);let p=t.filter(o=>d.has(typeof o=="string"?o:o.name));return[l,new Proxy(e,{get:(o,r)=>r==="executionProviders"?p:Reflect.get(o,r)})]}}),tv=I(()=>{"use strict";Ph()}),Ah,rv=I(()=>{"use strict";Ah="1.30.0"}),ni,ke,kh=I(()=>{"use strict";rv(),ni="warning",ke={wasm:{},webgl:{},webgpu:{},versions:{common:Ah},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);ni=e}},get logLevel(){return ni}},Object.defineProperty(ke,"logLevel",{enumerable:!0})}),Y,nv=I(()=>{"use strict";kh(),Y=ke}),Dh,zh,iv=I(()=>{"use strict";Dh=(e,t)=>{let n=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);n.width=e.dims[3],n.height=e.dims[2];let s=n.getContext("2d");if(s!=null){let l,u;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(l=e.dims[2],u=e.dims[3]):(l=e.dims[3],u=e.dims[2]);let d=t?.format!==void 0?t.format:"RGB",p=t?.norm,o,r;p===void 0||p.mean===void 0?o=[255,255,255,255]:typeof p.mean=="number"?o=[p.mean,p.mean,p.mean,p.mean]:(o=[p.mean[0],p.mean[1],p.mean[2],0],p.mean[3]!==void 0&&(o[3]=p.mean[3])),p===void 0||p.bias===void 0?r=[0,0,0,0]:typeof p.bias=="number"?r=[p.bias,p.bias,p.bias,p.bias]:(r=[p.bias[0],p.bias[1],p.bias[2],0],p.bias[3]!==void 0&&(r[3]=p.bias[3]));let i=u*l,a=0,c=i,h=i*2,f=-1;d==="RGBA"?(a=0,c=i,h=i*2,f=i*3):d==="RGB"?(a=0,c=i,h=i*2):d==="RBG"&&(a=0,h=i,c=i*2);for(let g=0;g<u;g++)for(let b=0;b<l;b++){let y=(e.data[a++]-r[0])*o[0],m=(e.data[c++]-r[1])*o[1],v=(e.data[h++]-r[2])*o[2],w=f===-1?255:(e.data[f++]-r[3])*o[3];s.fillStyle="rgba("+y+","+m+","+v+","+w+")",s.fillRect(b,g,1,1)}if("toDataURL"in n)return n.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},zh=(e,t)=>{let n=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),s;if(n!=null){let l,u,d;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(l=e.dims[2],u=e.dims[1],d=e.dims[3]):(l=e.dims[3],u=e.dims[2],d=e.dims[1]);let p=t!==void 0&&t.format!==void 0?t.format:"RGB",o=t?.norm,r,i;o===void 0||o.mean===void 0?r=[255,255,255,255]:typeof o.mean=="number"?r=[o.mean,o.mean,o.mean,o.mean]:(r=[o.mean[0],o.mean[1],o.mean[2],255],o.mean[3]!==void 0&&(r[3]=o.mean[3])),o===void 0||o.bias===void 0?i=[0,0,0,0]:typeof o.bias=="number"?i=[o.bias,o.bias,o.bias,o.bias]:(i=[o.bias[0],o.bias[1],o.bias[2],0],o.bias[3]!==void 0&&(i[3]=o.bias[3]));let a=u*l;if(t!==void 0&&(t.format!==void 0&&d===4&&t.format!=="RGBA"||d===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let c=4,h=0,f=1,g=2,b=3,y=0,m=a,v=a*2,w=-1;p==="RGBA"?(y=0,m=a,v=a*2,w=a*3):p==="RGB"?(y=0,m=a,v=a*2):p==="RBG"&&(y=0,v=a,m=a*2),s=n.createImageData(l,u);for(let x=0;x<u*l;h+=c,f+=c,g+=c,b+=c,x++)s.data[h]=(e.data[y++]-i[0])*r[0],s.data[f]=(e.data[m++]-i[1])*r[1],s.data[g]=(e.data[v++]-i[2])*r[2],s.data[b]=w===-1?255:(e.data[w++]-i[3])*r[3]}else throw new Error("Can not access image data");return s}}),bn,Nh,Ch,Rh,Bh,jh,ov=I(()=>{"use strict";Fa(),bn=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:n,width:s}=t,l=t.norm??{mean:255,bias:0},u,d;typeof l.mean=="number"?u=[l.mean,l.mean,l.mean,l.mean]:u=[l.mean[0],l.mean[1],l.mean[2],l.mean[3]??255],typeof l.bias=="number"?d=[l.bias,l.bias,l.bias,l.bias]:d=[l.bias[0],l.bias[1],l.bias[2],l.bias[3]??0];let p=t.format!==void 0?t.format:"RGBA",o=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",r=n*s,i=o==="RGBA"?new Float32Array(r*4):new Float32Array(r*3),a=4,c=0,h=1,f=2,g=3,b=0,y=r,m=r*2,v=-1;p==="RGB"&&(a=3,c=0,h=1,f=2,g=-1),o==="RGBA"?v=r*3:o==="RBG"?(b=0,m=r,y=r*2):o==="BGR"&&(m=0,y=r,b=r*2);for(let w=0;w<r;w++,c+=a,f+=a,h+=a,g+=a)i[b++]=(e[c]+d[0])/u[0],i[y++]=(e[h]+d[1])/u[1],i[m++]=(e[f]+d[2])/u[2],v!==-1&&g!==-1&&(i[v++]=(e[g]+d[3])/u[3]);return o==="RGBA"?new Ve("float32",i,[1,4,n,s]):new Ve("float32",i,[1,3,n,s])},Nh=async(e,t)=>{let n=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,s=typeof ImageData<"u"&&e instanceof ImageData,l=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,u=typeof e=="string",d,p=t??{},o=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},r=i=>typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||i instanceof OffscreenCanvas?i.getContext("2d"):null;if(n){let i=o();i.width=e.width,i.height=e.height;let a=r(i);if(a!=null){let c=e.height,h=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(c=t.resizedHeight,h=t.resizedWidth),t!==void 0){if(p=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");p.tensorFormat="RGBA",p.height=c,p.width=h}else p.tensorFormat="RGBA",p.height=c,p.width=h;a.drawImage(e,0,0),d=a.getImageData(0,0,h,c).data}else throw new Error("Can not access image data")}else if(s){let i,a;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(i=t.resizedHeight,a=t.resizedWidth):(i=e.height,a=e.width),t!==void 0&&(p=t),p.format="RGBA",p.height=i,p.width=a,t!==void 0){let c=o();c.width=a,c.height=i;let h=r(c);if(h!=null)h.putImageData(e,0,0),d=h.getImageData(0,0,a,i).data;else throw new Error("Can not access image data")}else d=e.data}else if(l){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let i=o();i.width=e.width,i.height=e.height;let a=r(i);if(a!=null){let c=e.height,h=e.width;return a.drawImage(e,0,0,h,c),d=a.getImageData(0,0,h,c).data,p.height=c,p.width=h,bn(d,p)}else throw new Error("Can not access image data")}else{if(u)return new Promise((i,a)=>{let c=o(),h=r(c);if(!e||!h)return a();let f=new Image;f.crossOrigin="Anonymous",f.src=e,f.onload=()=>{c.width=f.width,c.height=f.height,h.drawImage(f,0,0,c.width,c.height);let g=h.getImageData(0,0,c.width,c.height);p.height=c.height,p.width=c.width,i(bn(g.data,p))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(d!==void 0)return bn(d,p);throw new Error("Input data provided is not supported - aborted tensor creation")},Ch=(e,t)=>{let{width:n,height:s,download:l,dispose:u}=t,d=[1,s,n,4];return new Ve({location:"texture",type:"float32",texture:e,dims:d,download:l,dispose:u})},Rh=(e,t)=>{let{dataType:n,dims:s,download:l,dispose:u}=t;return new Ve({location:"gpu-buffer",type:n??"float32",gpuBuffer:e,dims:s,download:l,dispose:u})},Bh=(e,t)=>{let{dataType:n,dims:s,download:l,dispose:u}=t;return new Ve({location:"ml-tensor",type:n??"float32",mlTensor:e,dims:s,download:l,dispose:u})},jh=(e,t,n)=>new Ve({location:"cpu-pinned",type:e,data:t,dims:n??[t.length]})}),nr,Wr,ii,Mh,av=I(()=>{"use strict";nr=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),Wr=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),ii=!1,Mh=()=>{if(!ii){ii=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,n=globalThis.Float16Array,s=typeof n<"u"&&n.from;e&&(nr.set("int64",BigInt64Array),Wr.set(BigInt64Array,"int64")),t&&(nr.set("uint64",BigUint64Array),Wr.set(BigUint64Array,"uint64")),s?(nr.set("float16",n),Wr.set(n,"float16")):nr.set("float16",Uint16Array)}}}),Fh,Lh,sv=I(()=>{"use strict";Fa(),Fh=e=>{let t=1;for(let n=0;n<e.length;n++){let s=e[n];if(typeof s!="number"||!Number.isSafeInteger(s))throw new TypeError(`dims[${n}] must be an integer, got: ${s}`);if(s<0)throw new RangeError(`dims[${n}] must be a non-negative integer, got: ${s}`);t*=s}return t},Lh=(e,t)=>{switch(e.location){case"cpu":return new Ve(e.type,e.data,t);case"cpu-pinned":return new Ve({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new Ve({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new Ve({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new Ve({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),Ve,Fa=I(()=>{"use strict";iv(),ov(),av(),sv(),Ve=class{constructor(e,t,n){Mh();let s,l;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,s=e.type,l=e.dims,e.location){case"cpu-pinned":{let d=nr.get(s);if(!d)throw new TypeError(`unsupported type "${s}" to create tensor from pinned buffer`);if(!(e.data instanceof d))throw new TypeError(`buffer should be of type ${d.name}`);this.cpuData=e.data;break}case"texture":{if(s!=="float32")throw new TypeError(`unsupported type "${s}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(s!=="float32"&&s!=="float16"&&s!=="int32"&&s!=="int64"&&s!=="uint32"&&s!=="uint8"&&s!=="bool"&&s!=="uint4"&&s!=="int4")throw new TypeError(`unsupported type "${s}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(s!=="float32"&&s!=="float16"&&s!=="int32"&&s!=="int64"&&s!=="uint32"&&s!=="uint64"&&s!=="int8"&&s!=="uint8"&&s!=="bool"&&s!=="uint4"&&s!=="int4")throw new TypeError(`unsupported type "${s}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let d,p;if(typeof e=="string")if(s=e,p=n,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");d=t}else{let o=nr.get(e);if(o===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&o===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${o.name} as data.`);e==="uint64"||e==="int64"?d=o.from(t,BigInt):d=o.from(t)}else if(t instanceof o)d=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")d=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&o!==Uint16Array)d=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${s} tensor's data must be type of ${o}`)}else if(p=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let o=typeof e[0];if(o==="string")s="string",d=e;else if(o==="boolean")s="bool",d=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${o}.`)}else if(e instanceof Uint8ClampedArray)s="uint8",d=Uint8Array.from(e);else{let o=Wr.get(e.constructor);if(o===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);s=o,d=e}if(p===void 0)p=[d.length];else if(!Array.isArray(p))throw new TypeError("A tensor's dims must be a number array");l=p,this.cpuData=d,this.dataLocation="cpu"}let u=Fh(l);if(this.cpuData&&u!==this.cpuData.length&&!((s==="uint4"||s==="int4")&&Math.ceil(u/2)===this.cpuData.length))throw new Error(`Tensor's size(${u}) does not match data length(${this.cpuData.length}).`);this.type=s,this.dims=l,this.size=u}static async fromImage(e,t){return Nh(e,t)}static fromTexture(e,t){return Ch(e,t)}static fromGpuBuffer(e,t){return Rh(e,t)}static fromMLTensor(e,t){return Bh(e,t)}static fromPinnedBuffer(e,t,n){return jh(e,t,n)}toDataURL(e){return Dh(this,e)}toImageData(e){return zh(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return Lh(this,e)}}}),Je,Vh=I(()=>{"use strict";Fa(),Je=Ve}),sn,oi,st,Qe,zt,Nt,Uh=I(()=>{"use strict";kh(),sn=(e,t)=>{(typeof ke.trace>"u"?!ke.wasm.trace:!ke.trace)||console.timeStamp(`${e}::ORT::${t}`)},oi=(e,t)=>{let n=new Error().stack?.split(/\r\n|\r|\n/g)||[],s=!1;for(let l=0;l<n.length;l++){if(s&&!n[l].includes("TRACE_FUNC")){let u=`FUNC_${e}::${n[l].trim().split(" ")[1]}`;t&&(u+=`::${t}`),sn("CPU",u);return}n[l].includes("TRACE_FUNC")&&(s=!0)}},st=e=>{(typeof ke.trace>"u"?!ke.wasm.trace:!ke.trace)||oi("BEGIN",e)},Qe=e=>{(typeof ke.trace>"u"?!ke.wasm.trace:!ke.trace)||oi("END",e)},zt=e=>{(typeof ke.trace>"u"?!ke.wasm.trace:!ke.trace)||console.time(`ORT::${e}`)},Nt=e=>{(typeof ke.trace>"u"?!ke.wasm.trace:!ke.trace)||console.timeEnd(`ORT::${e}`)}}),qh,uv=I(()=>{"use strict";Ph(),Vh(),Uh(),qh=class Gh{constructor(t){this.handler=t}async run(t,n,s){st(),zt("InferenceSession.run");let l={},u={};if(typeof t!="object"||t===null||t instanceof Je||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let d=!0;if(typeof n=="object"){if(n===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(n instanceof Je)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(n)){if(n.length===0)throw new TypeError("'fetches' cannot be an empty array.");d=!1;for(let r of n){if(typeof r!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(r)===-1)throw new RangeError(`'fetches' contains invalid output name: ${r}.`);l[r]=null}if(typeof s=="object"&&s!==null)u=s;else if(typeof s<"u")throw new TypeError("'options' must be an object.")}else{let r=!1,i=Object.getOwnPropertyNames(n);for(let a of this.outputNames)if(i.indexOf(a)!==-1){let c=n[a];(c===null||c instanceof Je)&&(r=!0,d=!1,l[a]=c)}if(r){if(typeof s=="object"&&s!==null)u=s;else if(typeof s<"u")throw new TypeError("'options' must be an object.")}else u=n}}else if(typeof n<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let r of this.inputNames)if(typeof t[r]>"u")throw new Error(`input '${r}' is missing in 'feeds'.`);if(d)for(let r of this.outputNames)l[r]=null;let p=await this.handler.run(t,l,u),o={};for(let r in p)if(Object.hasOwnProperty.call(p,r)){let i=p[r];i instanceof Je?o[r]=i:o[r]=new Je(i.type,i.data,i.dims)}return Nt("InferenceSession.run"),Qe(),o}async release(){return this.handler.dispose()}static async create(t,n,s,l){st(),zt("InferenceSession.create");let u,d={};if(typeof t=="string"){if(u=t,typeof n=="object"&&n!==null)d=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(u=t,typeof n=="object"&&n!==null)d=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let i=t,a=0,c=t.byteLength;if(typeof n=="object"&&n!==null)d=n;else if(typeof n=="number"){if(a=n,!Number.isSafeInteger(a))throw new RangeError("'byteOffset' must be an integer.");if(a<0||a>=i.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${i.byteLength}).`);if(c=t.byteLength-a,typeof s=="number"){if(c=s,!Number.isSafeInteger(c))throw new RangeError("'byteLength' must be an integer.");if(c<=0||a+c>i.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${i.byteLength-a}].`);if(typeof l=="object"&&l!==null)d=l;else if(typeof l<"u")throw new TypeError("'options' must be an object.")}else if(typeof s<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof n<"u")throw new TypeError("'options' must be an object.");u=new Uint8Array(i,a,c)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[p,o]=await Eh(d),r=await p.createInferenceSessionHandler(u,o);return Nt("InferenceSession.create"),Qe(),new Gh(r)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),La,lv=I(()=>{"use strict";uv(),La=qh}),dv=I(()=>{"use strict"}),pv=I(()=>{"use strict"}),cv=I(()=>{"use strict"}),hv=I(()=>{"use strict"}),Hh={};Ir(Hh,{InferenceSession:()=>La,TRACE:()=>sn,TRACE_EVENT_BEGIN:()=>zt,TRACE_EVENT_END:()=>Nt,TRACE_FUNC_BEGIN:()=>st,TRACE_FUNC_END:()=>Qe,Tensor:()=>Je,env:()=>Y,registerBackend:()=>Dt});var Ce=I(()=>{"use strict";tv(),nv(),lv(),Vh(),dv(),pv(),Uh(),cv(),hv()});function ir(e,t,n,s){if(t===void 0)return fv(e);if(n===void 0)yn(e,t);else if(typeof n=="number"&&s===void 0)yn(e,t);else if(typeof n=="string"&&s===void 0)yn(e,n,1,t);else if(typeof n=="string"&&typeof s=="number")yn(e,n,s,t);else throw new TypeError("input is valid")}function fv(e){return{verbose:ir.verbose.bind(null,e),info:ir.info.bind(null,e),warning:ir.warning.bind(null,e),error:ir.error.bind(null,e),fatal:ir.fatal.bind(null,e)}}function yn(e,t,n,s){let l=vr[s||""]||vr[""];Ro[e]<Ro[l.minimalSeverity]||(l.logDateTime&&(t=`${new Date().toISOString()}|${t}`),l.logSourceLocation,Wh[l.provider].log(e,t,s))}var Ss,Os,Ro,Wh,ai,vr,Ie,si,ui,Kh,kr,ut=I(()=>{"use strict";Ss=class{log(e,t,n){}},Os=class{log(e,t,n){console.log(`${this.color(e)} ${n?"\x1B[35m"+n+"\x1B[0m ":""}${t}`)}color(e){switch(e){case"verbose":return"\x1B[34;40mv\x1B[0m";case"info":return"\x1B[32mi\x1B[0m";case"warning":return"\x1B[30;43mw\x1B[0m";case"error":return"\x1B[31;40me\x1B[0m";case"fatal":return"\x1B[101mf\x1B[0m";default:throw new Error(`unsupported severity: ${e}`)}}},Ro={verbose:1e3,info:2e3,warning:4e3,error:5e3,fatal:6e3},Wh={none:new Ss,console:new Os},ai={provider:"console",minimalSeverity:"warning",logDateTime:!0,logSourceLocation:!1},vr={"":ai},(e=>{function t(r,i){e("verbose",r,i)}e.verbose=t;function n(r,i){e("info",r,i)}e.info=n;function s(r,i){e("warning",r,i)}e.warning=s;function l(r,i){e("error",r,i)}e.error=l;function u(r,i){e("fatal",r,i)}e.fatal=u;function d(r){vr={},p("",r||{})}e.reset=d;function p(r,i){if(r==="*")d(i);else{let a=vr[r]||ai;vr[r]={provider:i.provider||a.provider,minimalSeverity:i.minimalSeverity||a.minimalSeverity,logDateTime:i.logDateTime===void 0?a.logDateTime:i.logDateTime,logSourceLocation:i.logSourceLocation===void 0?a.logSourceLocation:i.logSourceLocation}}}e.set=p;function o(r){let i={};r.logLevel&&(i.minimalSeverity=r.logLevel),p("",i)}e.setWithEnv=o})(ir||={}),Ie=ir,si=class{constructor(e,t,n,s,l,u){this.category=e,this.name=t,this.startTime=n,this.endCallback=s,this.timer=l,this.ctx=u}async end(){return this.endCallback(this)}async checkTimer(){if(this.ctx===void 0||this.timer===void 0)throw new Error("No webgl timer found");return this.ctx.endTimer(),this.ctx.waitForQueryAndGetTime(this.timer)}},ui=class{constructor(e,t,n,s){this.category=e,this.name=t,this.startTime=n,this.endTime=s}},Kh=class{constructor(e,t,n){this._started=!1,this._flushPointer=0,this._started=!1,this._maxNumberEvents=e===void 0?1e4:e,this._flushBatchSize=t===void 0?10:t,this._flushIntervalInMilliseconds=n===void 0?5e3:n}static create(e){return e===void 0?new this:new this(e.maxNumberEvents,e.flushBatchSize,e.flushIntervalInMilliseconds)}start(){this._started=!0,this._timingEvents=[],this._flushTime=kr(),this._flushPointer=0}stop(){for(this._started=!1;this._flushPointer<this._timingEvents.length;this._flushPointer++)this.logOneEvent(this._timingEvents[this._flushPointer])}event(e,t,n,s){let l=this._started?this.begin(e,t,s):void 0,u=!1,d=n();if(d&&typeof d.then=="function")return u=!0,new Promise((p,o)=>{d.then(async r=>{l&&await l.end(),p(r)},async r=>{l&&await l.end(),o(r)})});if(!u&&l){let p=l.end();if(p&&typeof p.then=="function")return new Promise((o,r)=>{p.then(()=>{o(d)},i=>{r(i)})})}return d}begin(e,t,n){if(!this._started)throw new Error("profiler is not started yet");if(n===void 0){let s=kr();return this.flush(s),new si(e,t,s,l=>this.endSync(l))}else{let s=n.beginTimer();return new si(e,t,0,async l=>this.end(l),s,n)}}async end(e){let t=await e.checkTimer();this._timingEvents.length<this._maxNumberEvents&&(this._timingEvents.push(new ui(e.category,e.name,e.startTime,t)),this.flush(t))}endSync(e){let t=kr();this._timingEvents.length<this._maxNumberEvents&&(this._timingEvents.push(new ui(e.category,e.name,e.startTime,t)),this.flush(t))}logOneEvent(e){Ie.verbose(`Profiler.${e.category}`,`${(e.endTime-e.startTime).toFixed(2)}ms on event '${e.name}' at ${e.endTime.toFixed(2)}`)}flush(e){if(this._timingEvents.length-this._flushPointer>=this._flushBatchSize||e-this._flushTime>=this._flushIntervalInMilliseconds){for(let t=this._flushPointer;this._flushPointer<t+this._flushBatchSize&&this._flushPointer<this._timingEvents.length;this._flushPointer++)this.logOneEvent(this._timingEvents[this._flushPointer]);this._flushTime=kr()}}get started(){return this._started}},kr=typeof performance<"u"&&performance.now?()=>performance.now():Date.now});function gv(e,t,n){for(let s of n){let l=s[0],u=s[1],d=s[2],p=s[3],o=s[4];if(e.opType===l){for(let r of t)if((r.domain===u||r.domain==="ai.onnx"&&u==="")&&mv(r.version,d))return{opImpl:p,opInit:o}}}throw new TypeError(`cannot resolve operator '${e.opType}' with opsets: ${t.map(s=>`${s.domain||"ai.onnx"} v${s.version}`).join(", ")}`)}function mv(e,t){if(t.endsWith("+")){let n=Number.parseInt(t.substring(0,t.length-1),10);return!isNaN(n)&&n<=e}else if(t.split("-").length===2){let n=t.split("-"),s=Number.parseInt(n[0],10),l=Number.parseInt(n[1],10);return!isNaN(s)&&!isNaN(l)&&s<=e&&e<=l}else return Number.parseInt(t,10)===e}var bv=I(()=>{"use strict"}),yv=H(e=>{"use strict";e.__esModule=!0;var t=(function(){function n(s){if(!s)throw new TypeError("Invalid argument; `value` has no value.");this.value=n.EMPTY,s&&n.isGuid(s)&&(this.value=s)}return n.isGuid=function(s){var l=s.toString();return s&&(s instanceof n||n.validator.test(l))},n.create=function(){return new n([n.gen(2),n.gen(1),n.gen(1),n.gen(1),n.gen(3)].join("-"))},n.createEmpty=function(){return new n("emptyguid")},n.parse=function(s){return new n(s)},n.raw=function(){return[n.gen(2),n.gen(1),n.gen(1),n.gen(1),n.gen(3)].join("-")},n.gen=function(s){for(var l="",u=0;u<s;u++)l+=((1+Math.random())*65536|0).toString(16).substring(1);return l},n.prototype.equals=function(s){return n.isGuid(s)&&this.value===s.toString()},n.prototype.isEmpty=function(){return this.value===n.EMPTY},n.prototype.toString=function(){return this.value},n.prototype.toJSON=function(){return{value:this.value}},n.validator=new RegExp("^[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}$","i"),n.EMPTY="00000000-0000-0000-0000-000000000000",n})();e.Guid=t});function me(e,t,n){this.low=e|0,this.high=t|0,this.unsigned=!!n}function Ne(e){return(e&&e.__isLong__)===!0}function Es(e){var t=Math.clz32(e&-e);return e?31-t:t}function Mt(e,t){var n,s,l;return t?(e>>>=0,(l=0<=e&&e<256)&&(s=jo[e],s)?s:(n=pe(e,0,!0),l&&(jo[e]=n),n)):(e|=0,(l=-128<=e&&e<128)&&(s=Bo[e],s)?s:(n=pe(e,e<0?-1:0,!1),l&&(Bo[e]=n),n))}function Ze(e,t){if(isNaN(e))return t?dt:Xe;if(t){if(e<0)return dt;if(e>=Mo)return Vo}else{if(e<=-Fo)return Be;if(e+1>=Fo)return Lo}return e<0?Ze(-e,t).neg():pe(e%or|0,e/or|0,t)}function pe(e,t,n){return new me(e,t,n)}function Va(e,t,n){if(e.length===0)throw Error("empty string");if(typeof t=="number"?(n=t,t=!1):t=!!t,e==="NaN"||e==="Infinity"||e==="+Infinity"||e==="-Infinity")return t?dt:Xe;if(n=n||10,n<2||36<n)throw RangeError("radix");var s;if((s=e.indexOf("-"))>0)throw Error("interior hyphen");if(s===0)return Va(e.substring(1),t,n).neg();for(var l=Ze(tn(n,8)),u=Xe,d=0;d<e.length;d+=8){var p=Math.min(8,e.length-d),o=parseInt(e.substring(d,d+p),n);if(p<8){var r=Ze(tn(n,p));u=u.mul(r).add(Ze(o))}else u=u.mul(l),u=u.add(Ze(o))}return u.unsigned=t,u}function Ge(e,t){return typeof e=="number"?Ze(e,t):typeof e=="string"?Va(e,t):pe(e.low,e.high,typeof t=="boolean"?t:e.unsigned)}var je,Bo,jo,tn,li,Ps,or,Mo,Fo,di,Xe,dt,Ft,pi,_n,Lo,Vo,Be,z,ur,Xh=I(()=>{je=null;try{je=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}me.prototype.__isLong__,Object.defineProperty(me.prototype,"__isLong__",{value:!0}),me.isLong=Ne,Bo={},jo={},me.fromInt=Mt,me.fromNumber=Ze,me.fromBits=pe,tn=Math.pow,me.fromString=Va,me.fromValue=Ge,li=65536,Ps=1<<24,or=li*li,Mo=or*or,Fo=Mo/2,di=Mt(Ps),Xe=Mt(0),me.ZERO=Xe,dt=Mt(0,!0),me.UZERO=dt,Ft=Mt(1),me.ONE=Ft,pi=Mt(1,!0),me.UONE=pi,_n=Mt(-1),me.NEG_ONE=_n,Lo=pe(-1,2147483647,!1),me.MAX_VALUE=Lo,Vo=pe(-1,-1,!0),me.MAX_UNSIGNED_VALUE=Vo,Be=pe(0,-2147483648,!1),me.MIN_VALUE=Be,z=me.prototype,z.toInt=function(){return this.unsigned?this.low>>>0:this.low},z.toNumber=function(){return this.unsigned?(this.high>>>0)*or+(this.low>>>0):this.high*or+(this.low>>>0)},z.toString=function(e){if(e=e||10,e<2||36<e)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(Be)){var t=Ze(e),n=this.div(t),s=n.mul(t).sub(this);return n.toString(e)+s.toInt().toString(e)}else return"-"+this.neg().toString(e);for(var l=Ze(tn(e,6),this.unsigned),u=this,d="";;){var p=u.div(l),o=u.sub(p.mul(l)).toInt()>>>0,r=o.toString(e);if(u=p,u.isZero())return r+d;for(;r.length<6;)r="0"+r;d=""+r+d}},z.getHighBits=function(){return this.high},z.getHighBitsUnsigned=function(){return this.high>>>0},z.getLowBits=function(){return this.low},z.getLowBitsUnsigned=function(){return this.low>>>0},z.getNumBitsAbs=function(){if(this.isNegative())return this.eq(Be)?64:this.neg().getNumBitsAbs();for(var e=this.high!=0?this.high:this.low,t=31;t>0&&(e&1<<t)==0;t--);return this.high!=0?t+33:t+1},z.isSafeInteger=function(){var e=this.high>>21;return e?this.unsigned?!1:e===-1&&!(this.low===0&&this.high===-2097152):!0},z.isZero=function(){return this.high===0&&this.low===0},z.eqz=z.isZero,z.isNegative=function(){return!this.unsigned&&this.high<0},z.isPositive=function(){return this.unsigned||this.high>=0},z.isOdd=function(){return(this.low&1)===1},z.isEven=function(){return(this.low&1)===0},z.equals=function(e){return Ne(e)||(e=Ge(e)),this.unsigned!==e.unsigned&&this.high>>>31===1&&e.high>>>31===1?!1:this.high===e.high&&this.low===e.low},z.eq=z.equals,z.notEquals=function(e){return!this.eq(e)},z.neq=z.notEquals,z.ne=z.notEquals,z.lessThan=function(e){return this.comp(e)<0},z.lt=z.lessThan,z.lessThanOrEqual=function(e){return this.comp(e)<=0},z.lte=z.lessThanOrEqual,z.le=z.lessThanOrEqual,z.greaterThan=function(e){return this.comp(e)>0},z.gt=z.greaterThan,z.greaterThanOrEqual=function(e){return this.comp(e)>=0},z.gte=z.greaterThanOrEqual,z.ge=z.greaterThanOrEqual,z.compare=function(e){if(Ne(e)||(e=Ge(e)),this.eq(e))return 0;var t=this.isNegative(),n=e.isNegative();return t&&!n?-1:!t&&n?1:this.unsigned?e.high>>>0>this.high>>>0||e.high===this.high&&e.low>>>0>this.low>>>0?-1:1:this.sub(e).isNegative()?-1:1},z.comp=z.compare,z.negate=function(){return!this.unsigned&&this.eq(Be)?Be:this.not().add(Ft)},z.neg=z.negate,z.add=function(e){Ne(e)||(e=Ge(e));var t=this.high>>>16,n=this.high&65535,s=this.low>>>16,l=this.low&65535,u=e.high>>>16,d=e.high&65535,p=e.low>>>16,o=e.low&65535,r=0,i=0,a=0,c=0;return c+=l+o,a+=c>>>16,c&=65535,a+=s+p,i+=a>>>16,a&=65535,i+=n+d,r+=i>>>16,i&=65535,r+=t+u,r&=65535,pe(a<<16|c,r<<16|i,this.unsigned)},z.subtract=function(e){return Ne(e)||(e=Ge(e)),this.add(e.neg())},z.sub=z.subtract,z.multiply=function(e){if(this.isZero())return this;if(Ne(e)||(e=Ge(e)),je){var t=je.mul(this.low,this.high,e.low,e.high);return pe(t,je.get_high(),this.unsigned)}if(e.isZero())return this.unsigned?dt:Xe;if(this.eq(Be))return e.isOdd()?Be:Xe;if(e.eq(Be))return this.isOdd()?Be:Xe;if(this.isNegative())return e.isNegative()?this.neg().mul(e.neg()):this.neg().mul(e).neg();if(e.isNegative())return this.mul(e.neg()).neg();if(this.lt(di)&&e.lt(di))return Ze(this.toNumber()*e.toNumber(),this.unsigned);var n=this.high>>>16,s=this.high&65535,l=this.low>>>16,u=this.low&65535,d=e.high>>>16,p=e.high&65535,o=e.low>>>16,r=e.low&65535,i=0,a=0,c=0,h=0;return h+=u*r,c+=h>>>16,h&=65535,c+=l*r,a+=c>>>16,c&=65535,c+=u*o,a+=c>>>16,c&=65535,a+=s*r,i+=a>>>16,a&=65535,a+=l*o,i+=a>>>16,a&=65535,a+=u*p,i+=a>>>16,a&=65535,i+=n*r+s*o+l*p+u*d,i&=65535,pe(c<<16|h,i<<16|a,this.unsigned)},z.mul=z.multiply,z.divide=function(e){if(Ne(e)||(e=Ge(e)),e.isZero())throw Error("division by zero");if(je){if(!this.unsigned&&this.high===-2147483648&&e.low===-1&&e.high===-1)return this;var t=(this.unsigned?je.div_u:je.div_s)(this.low,this.high,e.low,e.high);return pe(t,je.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?dt:Xe;var n,s,l;if(this.unsigned){if(e.unsigned||(e=e.toUnsigned()),e.gt(this))return dt;if(e.gt(this.shru(1)))return pi;l=dt}else{if(this.eq(Be)){if(e.eq(Ft)||e.eq(_n))return Be;if(e.eq(Be))return Ft;var u=this.shr(1);return n=u.div(e).shl(1),n.eq(Xe)?e.isNegative()?Ft:_n:(s=this.sub(e.mul(n)),l=n.add(s.div(e)),l)}else if(e.eq(Be))return this.unsigned?dt:Xe;if(this.isNegative())return e.isNegative()?this.neg().div(e.neg()):this.neg().div(e).neg();if(e.isNegative())return this.div(e.neg()).neg();l=Xe}for(s=this;s.gte(e);){n=Math.max(1,Math.floor(s.toNumber()/e.toNumber()));for(var d=Math.ceil(Math.log(n)/Math.LN2),p=d<=48?1:tn(2,d-48),o=Ze(n),r=o.mul(e);r.isNegative()||r.gt(s);)n-=p,o=Ze(n,this.unsigned),r=o.mul(e);o.isZero()&&(o=Ft),l=l.add(o),s=s.sub(r)}return l},z.div=z.divide,z.modulo=function(e){if(Ne(e)||(e=Ge(e)),je){var t=(this.unsigned?je.rem_u:je.rem_s)(this.low,this.high,e.low,e.high);return pe(t,je.get_high(),this.unsigned)}return this.sub(this.div(e).mul(e))},z.mod=z.modulo,z.rem=z.modulo,z.not=function(){return pe(~this.low,~this.high,this.unsigned)},z.countLeadingZeros=function(){return this.high?Math.clz32(this.high):Math.clz32(this.low)+32},z.clz=z.countLeadingZeros,z.countTrailingZeros=function(){return this.low?Es(this.low):Es(this.high)+32},z.ctz=z.countTrailingZeros,z.and=function(e){return Ne(e)||(e=Ge(e)),pe(this.low&e.low,this.high&e.high,this.unsigned)},z.or=function(e){return Ne(e)||(e=Ge(e)),pe(this.low|e.low,this.high|e.high,this.unsigned)},z.xor=function(e){return Ne(e)||(e=Ge(e)),pe(this.low^e.low,this.high^e.high,this.unsigned)},z.shiftLeft=function(e){return Ne(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?pe(this.low<<e,this.high<<e|this.low>>>32-e,this.unsigned):pe(0,this.low<<e-32,this.unsigned)},z.shl=z.shiftLeft,z.shiftRight=function(e){return Ne(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?pe(this.low>>>e|this.high<<32-e,this.high>>e,this.unsigned):pe(this.high>>e-32,this.high>=0?0:-1,this.unsigned)},z.shr=z.shiftRight,z.shiftRightUnsigned=function(e){return Ne(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?pe(this.low>>>e|this.high<<32-e,this.high>>>e,this.unsigned):e===32?pe(this.high,0,this.unsigned):pe(this.high>>>e-32,0,this.unsigned)},z.shru=z.shiftRightUnsigned,z.shr_u=z.shiftRightUnsigned,z.rotateLeft=function(e){var t;return Ne(e)&&(e=e.toInt()),(e&=63)===0?this:e===32?pe(this.high,this.low,this.unsigned):e<32?(t=32-e,pe(this.low<<e|this.high>>>t,this.high<<e|this.low>>>t,this.unsigned)):(e-=32,t=32-e,pe(this.high<<e|this.low>>>t,this.low<<e|this.high>>>t,this.unsigned))},z.rotl=z.rotateLeft,z.rotateRight=function(e){var t;return Ne(e)&&(e=e.toInt()),(e&=63)===0?this:e===32?pe(this.high,this.low,this.unsigned):e<32?(t=32-e,pe(this.high<<t|this.low>>>e,this.low<<t|this.high>>>e,this.unsigned)):(e-=32,t=32-e,pe(this.low<<t|this.high>>>e,this.high<<t|this.low>>>e,this.unsigned))},z.rotr=z.rotateRight,z.toSigned=function(){return this.unsigned?pe(this.low,this.high,!1):this},z.toUnsigned=function(){return this.unsigned?this:pe(this.low,this.high,!0)},z.toBytes=function(e){return e?this.toBytesLE():this.toBytesBE()},z.toBytesLE=function(){var e=this.high,t=this.low;return[t&255,t>>>8&255,t>>>16&255,t>>>24,e&255,e>>>8&255,e>>>16&255,e>>>24]},z.toBytesBE=function(){var e=this.high,t=this.low;return[e>>>24,e>>>16&255,e>>>8&255,e&255,t>>>24,t>>>16&255,t>>>8&255,t&255]},me.fromBytes=function(e,t,n){return n?me.fromBytesLE(e,t):me.fromBytesBE(e,t)},me.fromBytesLE=function(e,t){return new me(e[0]|e[1]<<8|e[2]<<16|e[3]<<24,e[4]|e[5]<<8|e[6]<<16|e[7]<<24,t)},me.fromBytesBE=function(e,t){return new me(e[4]<<24|e[5]<<16|e[6]<<8|e[7],e[0]<<24|e[1]<<16|e[2]<<8|e[3],t)},typeof BigInt=="function"&&(me.fromBigInt=function(e,t){var n=Number(BigInt.asIntN(32,e)),s=Number(BigInt.asIntN(32,e>>BigInt(32)));return pe(n,s,t)},me.fromValue=function(e,t){return typeof e=="bigint"?me.fromBigInt(e,t):Ge(e,t)},z.toBigInt=function(){var e=BigInt(this.low>>>0),t=BigInt(this.unsigned?this.high>>>0:this.high);return t<<BigInt(32)|e}),ur=me}),Zh=H(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.ArgType=void 0;var t;(function(n){n[n.INPUT=0]="INPUT",n[n.OUTPUT=1]="OUTPUT"})(t||(e.ArgType=t={}))}),Ua=H(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.SIZE_PREFIX_LENGTH=e.FILE_IDENTIFIER_LENGTH=e.SIZEOF_INT=e.SIZEOF_SHORT=void 0,e.SIZEOF_SHORT=2,e.SIZEOF_INT=4,e.FILE_IDENTIFIER_LENGTH=4,e.SIZE_PREFIX_LENGTH=4}),Jh=H(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.isLittleEndian=e.float64=e.float32=e.int32=void 0,e.int32=new Int32Array(2),e.float32=new Float32Array(e.int32.buffer),e.float64=new Float64Array(e.int32.buffer),e.isLittleEndian=new Uint16Array(new Uint8Array([1,0]).buffer)[0]===1}),Qh=H(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.Encoding=void 0;var t;(function(n){n[n.UTF8_BYTES=1]="UTF8_BYTES",n[n.UTF16_STRING=2]="UTF16_STRING"})(t||(e.Encoding=t={}))}),Yh=H(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.ByteBuffer=void 0;var t=Ua(),n=Qh(),s=Jh(),l=class ef{constructor(d){this.bytes_=d,this.position_=0,this.text_decoder_=new TextDecoder}static allocate(d){return new ef(new Uint8Array(d))}clear(){this.position_=0}bytes(){return this.bytes_}position(){return this.position_}setPosition(d){this.position_=d}capacity(){return this.bytes_.length}readInt8(d){return this.readUint8(d)<<24>>24}readUint8(d){return this.bytes_[d]}readInt16(d){return this.readUint16(d)<<16>>16}readUint16(d){return this.bytes_[d]|this.bytes_[d+1]<<8}readInt32(d){return this.bytes_[d]|this.bytes_[d+1]<<8|this.bytes_[d+2]<<16|this.bytes_[d+3]<<24}readUint32(d){return this.readInt32(d)>>>0}readInt64(d){return BigInt.asIntN(64,BigInt(this.readUint32(d))+(BigInt(this.readUint32(d+4))<<BigInt(32)))}readUint64(d){return BigInt.asUintN(64,BigInt(this.readUint32(d))+(BigInt(this.readUint32(d+4))<<BigInt(32)))}readFloat32(d){return s.int32[0]=this.readInt32(d),s.float32[0]}readFloat64(d){return s.int32[s.isLittleEndian?0:1]=this.readInt32(d),s.int32[s.isLittleEndian?1:0]=this.readInt32(d+4),s.float64[0]}writeInt8(d,p){this.bytes_[d]=p}writeUint8(d,p){this.bytes_[d]=p}writeInt16(d,p){this.bytes_[d]=p,this.bytes_[d+1]=p>>8}writeUint16(d,p){this.bytes_[d]=p,this.bytes_[d+1]=p>>8}writeInt32(d,p){this.bytes_[d]=p,this.bytes_[d+1]=p>>8,this.bytes_[d+2]=p>>16,this.bytes_[d+3]=p>>24}writeUint32(d,p){this.bytes_[d]=p,this.bytes_[d+1]=p>>8,this.bytes_[d+2]=p>>16,this.bytes_[d+3]=p>>24}writeInt64(d,p){this.writeInt32(d,Number(BigInt.asIntN(32,p))),this.writeInt32(d+4,Number(BigInt.asIntN(32,p>>BigInt(32))))}writeUint64(d,p){this.writeUint32(d,Number(BigInt.asUintN(32,p))),this.writeUint32(d+4,Number(BigInt.asUintN(32,p>>BigInt(32))))}writeFloat32(d,p){s.float32[0]=p,this.writeInt32(d,s.int32[0])}writeFloat64(d,p){s.float64[0]=p,this.writeInt32(d,s.int32[s.isLittleEndian?0:1]),this.writeInt32(d+4,s.int32[s.isLittleEndian?1:0])}getBufferIdentifier(){if(this.bytes_.length<this.position_+t.SIZEOF_INT+t.FILE_IDENTIFIER_LENGTH)throw new Error("FlatBuffers: ByteBuffer is too short to contain an identifier.");let d="";for(let p=0;p<t.FILE_IDENTIFIER_LENGTH;p++)d+=String.fromCharCode(this.readInt8(this.position_+t.SIZEOF_INT+p));return d}__offset(d,p){let o=d-this.readInt32(d);return p<this.readInt16(o)?this.readInt16(o+p):0}__union(d,p){return d.bb_pos=p+this.readInt32(p),d.bb=this,d}__string(d,p){d+=this.readInt32(d);let o=this.readInt32(d);d+=t.SIZEOF_INT;let r=this.bytes_.subarray(d,d+o);return p===n.Encoding.UTF8_BYTES?r:this.text_decoder_.decode(r)}__union_with_string(d,p){return typeof d=="string"?this.__string(p):this.__union(d,p)}__indirect(d){return d+this.readInt32(d)}__vector(d){return d+this.readInt32(d)+t.SIZEOF_INT}__vector_len(d){return this.readInt32(d+this.readInt32(d))}__has_identifier(d){if(d.length!=t.FILE_IDENTIFIER_LENGTH)throw new Error("FlatBuffers: file identifier must be length "+t.FILE_IDENTIFIER_LENGTH);for(let p=0;p<t.FILE_IDENTIFIER_LENGTH;p++)if(d.charCodeAt(p)!=this.readInt8(this.position()+t.SIZEOF_INT+p))return!1;return!0}createScalarList(d,p){let o=[];for(let r=0;r<p;++r){let i=d(r);i!==null&&o.push(i)}return o}createObjList(d,p){let o=[];for(let r=0;r<p;++r){let i=d(r);i!==null&&o.push(i.unpack())}return o}};e.ByteBuffer=l}),_v=H(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.Builder=void 0;var t=Yh(),n=Ua(),s=class tf{constructor(u){this.minalign=1,this.vtable=null,this.vtable_in_use=0,this.isNested=!1,this.object_start=0,this.vtables=[],this.vector_num_elems=0,this.force_defaults=!1,this.string_maps=null,this.text_encoder=new TextEncoder;let d;u?d=u:d=1024,this.bb=t.ByteBuffer.allocate(d),this.space=d}clear(){this.bb.clear(),this.space=this.bb.capacity(),this.minalign=1,this.vtable=null,this.vtable_in_use=0,this.isNested=!1,this.object_start=0,this.vtables=[],this.vector_num_elems=0,this.force_defaults=!1,this.string_maps=null}forceDefaults(u){this.force_defaults=u}dataBuffer(){return this.bb}asUint8Array(){return this.bb.bytes().subarray(this.bb.position(),this.bb.position()+this.offset())}prep(u,d){u>this.minalign&&(this.minalign=u);let p=~(this.bb.capacity()-this.space+d)+1&u-1;for(;this.space<p+u+d;){let o=this.bb.capacity();this.bb=tf.growByteBuffer(this.bb),this.space+=this.bb.capacity()-o}this.pad(p)}pad(u){for(let d=0;d<u;d++)this.bb.writeInt8(--this.space,0)}writeInt8(u){this.bb.writeInt8(this.space-=1,u)}writeInt16(u){this.bb.writeInt16(this.space-=2,u)}writeInt32(u){this.bb.writeInt32(this.space-=4,u)}writeInt64(u){this.bb.writeInt64(this.space-=8,u)}writeFloat32(u){this.bb.writeFloat32(this.space-=4,u)}writeFloat64(u){this.bb.writeFloat64(this.space-=8,u)}addInt8(u){this.prep(1,0),this.writeInt8(u)}addInt16(u){this.prep(2,0),this.writeInt16(u)}addInt32(u){this.prep(4,0),this.writeInt32(u)}addInt64(u){this.prep(8,0),this.writeInt64(u)}addFloat32(u){this.prep(4,0),this.writeFloat32(u)}addFloat64(u){this.prep(8,0),this.writeFloat64(u)}addFieldInt8(u,d,p){(this.force_defaults||d!=p)&&(this.addInt8(d),this.slot(u))}addFieldInt16(u,d,p){(this.force_defaults||d!=p)&&(this.addInt16(d),this.slot(u))}addFieldInt32(u,d,p){(this.force_defaults||d!=p)&&(this.addInt32(d),this.slot(u))}addFieldInt64(u,d,p){(this.force_defaults||d!==p)&&(this.addInt64(d),this.slot(u))}addFieldFloat32(u,d,p){(this.force_defaults||d!=p)&&(this.addFloat32(d),this.slot(u))}addFieldFloat64(u,d,p){(this.force_defaults||d!=p)&&(this.addFloat64(d),this.slot(u))}addFieldOffset(u,d,p){(this.force_defaults||d!=p)&&(this.addOffset(d),this.slot(u))}addFieldStruct(u,d,p){d!=p&&(this.nested(d),this.slot(u))}nested(u){if(u!=this.offset())throw new TypeError("FlatBuffers: struct must be serialized inline.")}notNested(){if(this.isNested)throw new TypeError("FlatBuffers: object serialization must not be nested.")}slot(u){this.vtable!==null&&(this.vtable[u]=this.offset())}offset(){return this.bb.capacity()-this.space}static growByteBuffer(u){let d=u.capacity();if(d&3221225472)throw new Error("FlatBuffers: cannot grow buffer beyond 2 gigabytes.");let p=d<<1,o=t.ByteBuffer.allocate(p);return o.setPosition(p-d),o.bytes().set(u.bytes(),p-d),o}addOffset(u){this.prep(n.SIZEOF_INT,0),this.writeInt32(this.offset()-u+n.SIZEOF_INT)}startObject(u){this.notNested(),this.vtable==null&&(this.vtable=[]),this.vtable_in_use=u;for(let d=0;d<u;d++)this.vtable[d]=0;this.isNested=!0,this.object_start=this.offset()}endObject(){if(this.vtable==null||!this.isNested)throw new Error("FlatBuffers: endObject called without startObject");this.addInt32(0);let u=this.offset(),d=this.vtable_in_use-1;for(;d>=0&&this.vtable[d]==0;d--);let p=d+1;for(;d>=0;d--)this.addInt16(this.vtable[d]!=0?u-this.vtable[d]:0);let o=2;this.addInt16(u-this.object_start);let r=(p+o)*n.SIZEOF_SHORT;this.addInt16(r);let i=0,a=this.space;e:for(d=0;d<this.vtables.length;d++){let c=this.bb.capacity()-this.vtables[d];if(r==this.bb.readInt16(c)){for(let h=n.SIZEOF_SHORT;h<r;h+=n.SIZEOF_SHORT)if(this.bb.readInt16(a+h)!=this.bb.readInt16(c+h))continue e;i=this.vtables[d];break}}return i?(this.space=this.bb.capacity()-u,this.bb.writeInt32(this.space,i-u)):(this.vtables.push(this.offset()),this.bb.writeInt32(this.bb.capacity()-u,this.offset()-u)),this.isNested=!1,u}finish(u,d,p){let o=p?n.SIZE_PREFIX_LENGTH:0;if(d){let r=d;if(this.prep(this.minalign,n.SIZEOF_INT+n.FILE_IDENTIFIER_LENGTH+o),r.length!=n.FILE_IDENTIFIER_LENGTH)throw new TypeError("FlatBuffers: file identifier must be length "+n.FILE_IDENTIFIER_LENGTH);for(let i=n.FILE_IDENTIFIER_LENGTH-1;i>=0;i--)this.writeInt8(r.charCodeAt(i))}this.prep(this.minalign,n.SIZEOF_INT+o),this.addOffset(u),o&&this.addInt32(this.bb.capacity()-this.space),this.bb.setPosition(this.space)}finishSizePrefixed(u,d){this.finish(u,d,!0)}requiredField(u,d){let p=this.bb.capacity()-u,o=p-this.bb.readInt32(p);if(!(d<this.bb.readInt16(o)&&this.bb.readInt16(o+d)!=0))throw new TypeError("FlatBuffers: field "+d+" must be set")}startVector(u,d,p){this.notNested(),this.vector_num_elems=d,this.prep(n.SIZEOF_INT,u*d),this.prep(p,u*d)}endVector(){return this.writeInt32(this.vector_num_elems),this.offset()}createSharedString(u){if(!u)return 0;if(this.string_maps||(this.string_maps=new Map),this.string_maps.has(u))return this.string_maps.get(u);let d=this.createString(u);return this.string_maps.set(u,d),d}createString(u){if(u==null)return 0;let d;return u instanceof Uint8Array?d=u:d=this.text_encoder.encode(u),this.addInt8(0),this.startVector(1,d.length,1),this.bb.setPosition(this.space-=d.length),this.bb.bytes().set(d,this.space),this.endVector()}createByteVector(u){return u==null?0:(this.startVector(1,u.length,1),this.bb.setPosition(this.space-=u.length),this.bb.bytes().set(u,this.space),this.endVector())}createObjectOffset(u){return u===null?0:typeof u=="string"?this.createString(u):u.pack(this)}createObjectOffsetList(u){let d=[];for(let p=0;p<u.length;++p){let o=u[p];if(o!==null)d.push(this.createObjectOffset(o));else throw new TypeError("FlatBuffers: Argument for createObjectOffsetList cannot contain null.")}return d}createStructOffsetList(u,d){return d(this,u.length),this.createObjectOffsetList(u.slice().reverse()),this.endVector()}};e.Builder=s}),he=H(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.Encoding=e.ByteBuffer=e.Builder=e.isLittleEndian=e.int32=e.float64=e.float32=e.SIZE_PREFIX_LENGTH=e.SIZEOF_SHORT=e.SIZEOF_INT=e.FILE_IDENTIFIER_LENGTH=void 0;var t=Ua();Object.defineProperty(e,"FILE_IDENTIFIER_LENGTH",{enumerable:!0,get:function(){return t.FILE_IDENTIFIER_LENGTH}}),Object.defineProperty(e,"SIZEOF_INT",{enumerable:!0,get:function(){return t.SIZEOF_INT}}),Object.defineProperty(e,"SIZEOF_SHORT",{enumerable:!0,get:function(){return t.SIZEOF_SHORT}}),Object.defineProperty(e,"SIZE_PREFIX_LENGTH",{enumerable:!0,get:function(){return t.SIZE_PREFIX_LENGTH}});var n=Jh();Object.defineProperty(e,"float32",{enumerable:!0,get:function(){return n.float32}}),Object.defineProperty(e,"float64",{enumerable:!0,get:function(){return n.float64}}),Object.defineProperty(e,"int32",{enumerable:!0,get:function(){return n.int32}}),Object.defineProperty(e,"isLittleEndian",{enumerable:!0,get:function(){return n.isLittleEndian}});var s=_v();Object.defineProperty(e,"Builder",{enumerable:!0,get:function(){return s.Builder}});var l=Yh();Object.defineProperty(e,"ByteBuffer",{enumerable:!0,get:function(){return l.ByteBuffer}});var u=Qh();Object.defineProperty(e,"Encoding",{enumerable:!0,get:function(){return u.Encoding}})}),rf=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,o,r,i){i===void 0&&(i=r);var a=Object.getOwnPropertyDescriptor(o,r);(!a||("get"in a?!o.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(p,i,a)}:function(p,o,r,i){i===void 0&&(i=r),p[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,o){Object.defineProperty(p,"default",{enumerable:!0,value:o})}:function(p,o){p.default=o}),s=e&&e.__importStar||(function(){var p=function(o){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var a in r)Object.prototype.hasOwnProperty.call(r,a)&&(i[i.length]=a);return i},p(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=p(o),a=0;a<i.length;a++)i[a]!=="default"&&t(r,o,i[a]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.ArgTypeAndIndex=void 0;var l=s(he()),u=Zh(),d=class Ht{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsArgTypeAndIndex(o,r){return(r||new Ht).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsArgTypeAndIndex(o,r){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(r||new Ht).__init(o.readInt32(o.position())+o.position(),o)}argType(){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.readInt8(this.bb_pos+o):u.ArgType.INPUT}index(){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.readUint32(this.bb_pos+o):0}static startArgTypeAndIndex(o){o.startObject(2)}static addArgType(o,r){o.addFieldInt8(0,r,u.ArgType.INPUT)}static addIndex(o,r){o.addFieldInt32(1,r,0)}static endArgTypeAndIndex(o){return o.endObject()}static createArgTypeAndIndex(o,r,i){return Ht.startArgTypeAndIndex(o),Ht.addArgType(o,r),Ht.addIndex(o,i),Ht.endArgTypeAndIndex(o)}};e.ArgTypeAndIndex=d}),nf=H(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.AttributeType=void 0;var t;(function(n){n[n.UNDEFINED=0]="UNDEFINED",n[n.FLOAT=1]="FLOAT",n[n.INT=2]="INT",n[n.STRING=3]="STRING",n[n.TENSOR=4]="TENSOR",n[n.GRAPH=5]="GRAPH",n[n.FLOATS=6]="FLOATS",n[n.INTS=7]="INTS",n[n.STRINGS=8]="STRINGS",n[n.TENSORS=9]="TENSORS",n[n.GRAPHS=10]="GRAPHS",n[n.SPARSE_TENSOR=11]="SPARSE_TENSOR",n[n.SPARSE_TENSORS=12]="SPARSE_TENSORS"})(t||(e.AttributeType=t={}))}),of=H(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.NodeType=void 0;var t;(function(n){n[n.Primitive=0]="Primitive",n[n.Fused=1]="Fused"})(t||(e.NodeType=t={}))}),af=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(o,r,i,a){a===void 0&&(a=i);var c=Object.getOwnPropertyDescriptor(r,i);(!c||("get"in c?!r.__esModule:c.writable||c.configurable))&&(c={enumerable:!0,get:function(){return r[i]}}),Object.defineProperty(o,a,c)}:function(o,r,i,a){a===void 0&&(a=i),o[a]=r[i]}),n=e&&e.__setModuleDefault||(Object.create?function(o,r){Object.defineProperty(o,"default",{enumerable:!0,value:r})}:function(o,r){o.default=r}),s=e&&e.__importStar||(function(){var o=function(r){return o=Object.getOwnPropertyNames||function(i){var a=[];for(var c in i)Object.prototype.hasOwnProperty.call(i,c)&&(a[a.length]=c);return a},o(r)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=o(r),c=0;c<a.length;c++)a[c]!=="default"&&t(i,r,a[c]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Node=void 0;var l=s(he()),u=$f(),d=of(),p=class Ae{constructor(){this.bb=null,this.bb_pos=0}__init(r,i){return this.bb_pos=r,this.bb=i,this}static getRootAsNode(r,i){return(i||new Ae).__init(r.readInt32(r.position())+r.position(),r)}static getSizePrefixedRootAsNode(r,i){return r.setPosition(r.position()+l.SIZE_PREFIX_LENGTH),(i||new Ae).__init(r.readInt32(r.position())+r.position(),r)}name(r){let i=this.bb.__offset(this.bb_pos,4);return i?this.bb.__string(this.bb_pos+i,r):null}docString(r){let i=this.bb.__offset(this.bb_pos,6);return i?this.bb.__string(this.bb_pos+i,r):null}domain(r){let i=this.bb.__offset(this.bb_pos,8);return i?this.bb.__string(this.bb_pos+i,r):null}sinceVersion(){let r=this.bb.__offset(this.bb_pos,10);return r?this.bb.readInt32(this.bb_pos+r):0}index(){let r=this.bb.__offset(this.bb_pos,12);return r?this.bb.readUint32(this.bb_pos+r):0}opType(r){let i=this.bb.__offset(this.bb_pos,14);return i?this.bb.__string(this.bb_pos+i,r):null}type(){let r=this.bb.__offset(this.bb_pos,16);return r?this.bb.readInt32(this.bb_pos+r):d.NodeType.Primitive}executionProviderType(r){let i=this.bb.__offset(this.bb_pos,18);return i?this.bb.__string(this.bb_pos+i,r):null}inputs(r,i){let a=this.bb.__offset(this.bb_pos,20);return a?this.bb.__string(this.bb.__vector(this.bb_pos+a)+r*4,i):null}inputsLength(){let r=this.bb.__offset(this.bb_pos,20);return r?this.bb.__vector_len(this.bb_pos+r):0}outputs(r,i){let a=this.bb.__offset(this.bb_pos,22);return a?this.bb.__string(this.bb.__vector(this.bb_pos+a)+r*4,i):null}outputsLength(){let r=this.bb.__offset(this.bb_pos,22);return r?this.bb.__vector_len(this.bb_pos+r):0}attributes(r,i){let a=this.bb.__offset(this.bb_pos,24);return a?(i||new u.Attribute).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+a)+r*4),this.bb):null}attributesLength(){let r=this.bb.__offset(this.bb_pos,24);return r?this.bb.__vector_len(this.bb_pos+r):0}inputArgCounts(r){let i=this.bb.__offset(this.bb_pos,26);return i?this.bb.readInt32(this.bb.__vector(this.bb_pos+i)+r*4):0}inputArgCountsLength(){let r=this.bb.__offset(this.bb_pos,26);return r?this.bb.__vector_len(this.bb_pos+r):0}inputArgCountsArray(){let r=this.bb.__offset(this.bb_pos,26);return r?new Int32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+r),this.bb.__vector_len(this.bb_pos+r)):null}implicitInputs(r,i){let a=this.bb.__offset(this.bb_pos,28);return a?this.bb.__string(this.bb.__vector(this.bb_pos+a)+r*4,i):null}implicitInputsLength(){let r=this.bb.__offset(this.bb_pos,28);return r?this.bb.__vector_len(this.bb_pos+r):0}static startNode(r){r.startObject(13)}static addName(r,i){r.addFieldOffset(0,i,0)}static addDocString(r,i){r.addFieldOffset(1,i,0)}static addDomain(r,i){r.addFieldOffset(2,i,0)}static addSinceVersion(r,i){r.addFieldInt32(3,i,0)}static addIndex(r,i){r.addFieldInt32(4,i,0)}static addOpType(r,i){r.addFieldOffset(5,i,0)}static addType(r,i){r.addFieldInt32(6,i,d.NodeType.Primitive)}static addExecutionProviderType(r,i){r.addFieldOffset(7,i,0)}static addInputs(r,i){r.addFieldOffset(8,i,0)}static createInputsVector(r,i){r.startVector(4,i.length,4);for(let a=i.length-1;a>=0;a--)r.addOffset(i[a]);return r.endVector()}static startInputsVector(r,i){r.startVector(4,i,4)}static addOutputs(r,i){r.addFieldOffset(9,i,0)}static createOutputsVector(r,i){r.startVector(4,i.length,4);for(let a=i.length-1;a>=0;a--)r.addOffset(i[a]);return r.endVector()}static startOutputsVector(r,i){r.startVector(4,i,4)}static addAttributes(r,i){r.addFieldOffset(10,i,0)}static createAttributesVector(r,i){r.startVector(4,i.length,4);for(let a=i.length-1;a>=0;a--)r.addOffset(i[a]);return r.endVector()}static startAttributesVector(r,i){r.startVector(4,i,4)}static addInputArgCounts(r,i){r.addFieldOffset(11,i,0)}static createInputArgCountsVector(r,i){r.startVector(4,i.length,4);for(let a=i.length-1;a>=0;a--)r.addInt32(i[a]);return r.endVector()}static startInputArgCountsVector(r,i){r.startVector(4,i,4)}static addImplicitInputs(r,i){r.addFieldOffset(12,i,0)}static createImplicitInputsVector(r,i){r.startVector(4,i.length,4);for(let a=i.length-1;a>=0;a--)r.addOffset(i[a]);return r.endVector()}static startImplicitInputsVector(r,i){r.startVector(4,i,4)}static endNode(r){return r.endObject()}static createNode(r,i,a,c,h,f,g,b,y,m,v,w,x,$){return Ae.startNode(r),Ae.addName(r,i),Ae.addDocString(r,a),Ae.addDomain(r,c),Ae.addSinceVersion(r,h),Ae.addIndex(r,f),Ae.addOpType(r,g),Ae.addType(r,b),Ae.addExecutionProviderType(r,y),Ae.addInputs(r,m),Ae.addOutputs(r,v),Ae.addAttributes(r,w),Ae.addInputArgCounts(r,x),Ae.addImplicitInputs(r,$),Ae.endNode(r)}};e.Node=p}),sf=H(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.EdgeEnd=void 0;var t=class{constructor(){this.bb=null,this.bb_pos=0}__init(n,s){return this.bb_pos=n,this.bb=s,this}nodeIndex(){return this.bb.readUint32(this.bb_pos)}srcArgIndex(){return this.bb.readInt32(this.bb_pos+4)}dstArgIndex(){return this.bb.readInt32(this.bb_pos+8)}static sizeOf(){return 12}static createEdgeEnd(n,s,l,u){return n.prep(4,12),n.writeInt32(u),n.writeInt32(l),n.writeInt32(s),n.offset()}};e.EdgeEnd=t}),uf=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,o,r,i){i===void 0&&(i=r);var a=Object.getOwnPropertyDescriptor(o,r);(!a||("get"in a?!o.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(p,i,a)}:function(p,o,r,i){i===void 0&&(i=r),p[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,o){Object.defineProperty(p,"default",{enumerable:!0,value:o})}:function(p,o){p.default=o}),s=e&&e.__importStar||(function(){var p=function(o){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var a in r)Object.prototype.hasOwnProperty.call(r,a)&&(i[i.length]=a);return i},p(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=p(o),a=0;a<i.length;a++)i[a]!=="default"&&t(r,o,i[a]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.NodeEdge=void 0;var l=s(he()),u=sf(),d=class It{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsNodeEdge(o,r){return(r||new It).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsNodeEdge(o,r){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(r||new It).__init(o.readInt32(o.position())+o.position(),o)}nodeIndex(){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.readUint32(this.bb_pos+o):0}inputEdges(o,r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new u.EdgeEnd).__init(this.bb.__vector(this.bb_pos+i)+o*12,this.bb):null}inputEdgesLength(){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.__vector_len(this.bb_pos+o):0}outputEdges(o,r){let i=this.bb.__offset(this.bb_pos,8);return i?(r||new u.EdgeEnd).__init(this.bb.__vector(this.bb_pos+i)+o*12,this.bb):null}outputEdgesLength(){let o=this.bb.__offset(this.bb_pos,8);return o?this.bb.__vector_len(this.bb_pos+o):0}static startNodeEdge(o){o.startObject(3)}static addNodeIndex(o,r){o.addFieldInt32(0,r,0)}static addInputEdges(o,r){o.addFieldOffset(1,r,0)}static startInputEdgesVector(o,r){o.startVector(12,r,4)}static addOutputEdges(o,r){o.addFieldOffset(2,r,0)}static startOutputEdgesVector(o,r){o.startVector(12,r,4)}static endNodeEdge(o){return o.endObject()}static createNodeEdge(o,r,i,a){return It.startNodeEdge(o),It.addNodeIndex(o,r),It.addInputEdges(o,i),It.addOutputEdges(o,a),It.endNodeEdge(o)}};e.NodeEdge=d}),lf=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,p,o,r){r===void 0&&(r=o);var i=Object.getOwnPropertyDescriptor(p,o);(!i||("get"in i?!p.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return p[o]}}),Object.defineProperty(d,r,i)}:function(d,p,o,r){r===void 0&&(r=o),d[r]=p[o]}),n=e&&e.__setModuleDefault||(Object.create?function(d,p){Object.defineProperty(d,"default",{enumerable:!0,value:p})}:function(d,p){d.default=p}),s=e&&e.__importStar||(function(){var d=function(p){return d=Object.getOwnPropertyNames||function(o){var r=[];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(r[r.length]=i);return r},d(p)};return function(p){if(p&&p.__esModule)return p;var o={};if(p!=null)for(var r=d(p),i=0;i<r.length;i++)r[i]!=="default"&&t(o,p,r[i]);return n(o,p),o}})();Object.defineProperty(e,"__esModule",{value:!0}),e.NodesToOptimizeIndices=void 0;var l=s(he()),u=class We{constructor(){this.bb=null,this.bb_pos=0}__init(p,o){return this.bb_pos=p,this.bb=o,this}static getRootAsNodesToOptimizeIndices(p,o){return(o||new We).__init(p.readInt32(p.position())+p.position(),p)}static getSizePrefixedRootAsNodesToOptimizeIndices(p,o){return p.setPosition(p.position()+l.SIZE_PREFIX_LENGTH),(o||new We).__init(p.readInt32(p.position())+p.position(),p)}nodeIndices(p){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.readUint32(this.bb.__vector(this.bb_pos+o)+p*4):0}nodeIndicesLength(){let p=this.bb.__offset(this.bb_pos,4);return p?this.bb.__vector_len(this.bb_pos+p):0}nodeIndicesArray(){let p=this.bb.__offset(this.bb_pos,4);return p?new Uint32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+p),this.bb.__vector_len(this.bb_pos+p)):null}numInputs(){let p=this.bb.__offset(this.bb_pos,6);return p?this.bb.readUint32(this.bb_pos+p):0}numOutputs(){let p=this.bb.__offset(this.bb_pos,8);return p?this.bb.readUint32(this.bb_pos+p):0}hasVariadicInput(){let p=this.bb.__offset(this.bb_pos,10);return p?!!this.bb.readInt8(this.bb_pos+p):!1}hasVariadicOutput(){let p=this.bb.__offset(this.bb_pos,12);return p?!!this.bb.readInt8(this.bb_pos+p):!1}numVariadicInputs(){let p=this.bb.__offset(this.bb_pos,14);return p?this.bb.readUint32(this.bb_pos+p):0}numVariadicOutputs(){let p=this.bb.__offset(this.bb_pos,16);return p?this.bb.readUint32(this.bb_pos+p):0}static startNodesToOptimizeIndices(p){p.startObject(7)}static addNodeIndices(p,o){p.addFieldOffset(0,o,0)}static createNodeIndicesVector(p,o){p.startVector(4,o.length,4);for(let r=o.length-1;r>=0;r--)p.addInt32(o[r]);return p.endVector()}static startNodeIndicesVector(p,o){p.startVector(4,o,4)}static addNumInputs(p,o){p.addFieldInt32(1,o,0)}static addNumOutputs(p,o){p.addFieldInt32(2,o,0)}static addHasVariadicInput(p,o){p.addFieldInt8(3,+o,0)}static addHasVariadicOutput(p,o){p.addFieldInt8(4,+o,0)}static addNumVariadicInputs(p,o){p.addFieldInt32(5,o,0)}static addNumVariadicOutputs(p,o){p.addFieldInt32(6,o,0)}static endNodesToOptimizeIndices(p){return p.endObject()}static createNodesToOptimizeIndices(p,o,r,i,a,c,h,f){return We.startNodesToOptimizeIndices(p),We.addNodeIndices(p,o),We.addNumInputs(p,r),We.addNumOutputs(p,i),We.addHasVariadicInput(p,a),We.addHasVariadicOutput(p,c),We.addNumVariadicInputs(p,h),We.addNumVariadicOutputs(p,f),We.endNodesToOptimizeIndices(p)}};e.NodesToOptimizeIndices=u}),df=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,o,r,i){i===void 0&&(i=r);var a=Object.getOwnPropertyDescriptor(o,r);(!a||("get"in a?!o.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(p,i,a)}:function(p,o,r,i){i===void 0&&(i=r),p[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,o){Object.defineProperty(p,"default",{enumerable:!0,value:o})}:function(p,o){p.default=o}),s=e&&e.__importStar||(function(){var p=function(o){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var a in r)Object.prototype.hasOwnProperty.call(r,a)&&(i[i.length]=a);return i},p(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=p(o),a=0;a<i.length;a++)i[a]!=="default"&&t(r,o,i[a]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.RuntimeOptimizationRecord=void 0;var l=s(he()),u=lf(),d=class Uo{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsRuntimeOptimizationRecord(o,r){return(r||new Uo).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsRuntimeOptimizationRecord(o,r){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(r||new Uo).__init(o.readInt32(o.position())+o.position(),o)}actionId(o){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,o):null}nodesToOptimizeIndices(o){let r=this.bb.__offset(this.bb_pos,6);return r?(o||new u.NodesToOptimizeIndices).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}producedOpIds(o,r){let i=this.bb.__offset(this.bb_pos,10);return i?this.bb.__string(this.bb.__vector(this.bb_pos+i)+o*4,r):null}producedOpIdsLength(){let o=this.bb.__offset(this.bb_pos,10);return o?this.bb.__vector_len(this.bb_pos+o):0}static startRuntimeOptimizationRecord(o){o.startObject(4)}static addActionId(o,r){o.addFieldOffset(0,r,0)}static addNodesToOptimizeIndices(o,r){o.addFieldOffset(1,r,0)}static addProducedOpIds(o,r){o.addFieldOffset(3,r,0)}static createProducedOpIdsVector(o,r){o.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)o.addOffset(r[i]);return o.endVector()}static startProducedOpIdsVector(o,r){o.startVector(4,r,4)}static endRuntimeOptimizationRecord(o){return o.endObject()}};e.RuntimeOptimizationRecord=d}),pf=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,o,r,i){i===void 0&&(i=r);var a=Object.getOwnPropertyDescriptor(o,r);(!a||("get"in a?!o.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(p,i,a)}:function(p,o,r,i){i===void 0&&(i=r),p[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,o){Object.defineProperty(p,"default",{enumerable:!0,value:o})}:function(p,o){p.default=o}),s=e&&e.__importStar||(function(){var p=function(o){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var a in r)Object.prototype.hasOwnProperty.call(r,a)&&(i[i.length]=a);return i},p(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=p(o),a=0;a<i.length;a++)i[a]!=="default"&&t(r,o,i[a]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.RuntimeOptimizationRecordContainerEntry=void 0;var l=s(he()),u=df(),d=class Wt{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsRuntimeOptimizationRecordContainerEntry(o,r){return(r||new Wt).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsRuntimeOptimizationRecordContainerEntry(o,r){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(r||new Wt).__init(o.readInt32(o.position())+o.position(),o)}optimizerName(o){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,o):null}runtimeOptimizationRecords(o,r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new u.RuntimeOptimizationRecord).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+o*4),this.bb):null}runtimeOptimizationRecordsLength(){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.__vector_len(this.bb_pos+o):0}static startRuntimeOptimizationRecordContainerEntry(o){o.startObject(2)}static addOptimizerName(o,r){o.addFieldOffset(0,r,0)}static addRuntimeOptimizationRecords(o,r){o.addFieldOffset(1,r,0)}static createRuntimeOptimizationRecordsVector(o,r){o.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)o.addOffset(r[i]);return o.endVector()}static startRuntimeOptimizationRecordsVector(o,r){o.startVector(4,r,4)}static endRuntimeOptimizationRecordContainerEntry(o){let r=o.endObject();return o.requiredField(r,4),r}static createRuntimeOptimizationRecordContainerEntry(o,r,i){return Wt.startRuntimeOptimizationRecordContainerEntry(o),Wt.addOptimizerName(o,r),Wt.addRuntimeOptimizationRecords(o,i),Wt.endRuntimeOptimizationRecordContainerEntry(o)}};e.RuntimeOptimizationRecordContainerEntry=d}),cf=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,o,r,i){i===void 0&&(i=r);var a=Object.getOwnPropertyDescriptor(o,r);(!a||("get"in a?!o.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(p,i,a)}:function(p,o,r,i){i===void 0&&(i=r),p[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,o){Object.defineProperty(p,"default",{enumerable:!0,value:o})}:function(p,o){p.default=o}),s=e&&e.__importStar||(function(){var p=function(o){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var a in r)Object.prototype.hasOwnProperty.call(r,a)&&(i[i.length]=a);return i},p(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=p(o),a=0;a<i.length;a++)i[a]!=="default"&&t(r,o,i[a]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.RuntimeOptimizations=void 0;var l=s(he()),u=pf(),d=class mr{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsRuntimeOptimizations(o,r){return(r||new mr).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsRuntimeOptimizations(o,r){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(r||new mr).__init(o.readInt32(o.position())+o.position(),o)}records(o,r){let i=this.bb.__offset(this.bb_pos,4);return i?(r||new u.RuntimeOptimizationRecordContainerEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+o*4),this.bb):null}recordsLength(){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.__vector_len(this.bb_pos+o):0}static startRuntimeOptimizations(o){o.startObject(1)}static addRecords(o,r){o.addFieldOffset(0,r,0)}static createRecordsVector(o,r){o.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)o.addOffset(r[i]);return o.endVector()}static startRecordsVector(o,r){o.startVector(4,r,4)}static endRuntimeOptimizations(o){return o.endObject()}static createRuntimeOptimizations(o,r){return mr.startRuntimeOptimizations(o),mr.addRecords(o,r),mr.endRuntimeOptimizations(o)}};e.RuntimeOptimizations=d}),Zn=H(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.TensorDataType=void 0;var t;(function(n){n[n.UNDEFINED=0]="UNDEFINED",n[n.FLOAT=1]="FLOAT",n[n.UINT8=2]="UINT8",n[n.INT8=3]="INT8",n[n.UINT16=4]="UINT16",n[n.INT16=5]="INT16",n[n.INT32=6]="INT32",n[n.INT64=7]="INT64",n[n.STRING=8]="STRING",n[n.BOOL=9]="BOOL",n[n.FLOAT16=10]="FLOAT16",n[n.DOUBLE=11]="DOUBLE",n[n.UINT32=12]="UINT32",n[n.UINT64=13]="UINT64",n[n.COMPLEX64=14]="COMPLEX64",n[n.COMPLEX128=15]="COMPLEX128",n[n.BFLOAT16=16]="BFLOAT16",n[n.FLOAT8E4M3FN=17]="FLOAT8E4M3FN",n[n.FLOAT8E4M3FNUZ=18]="FLOAT8E4M3FNUZ",n[n.FLOAT8E5M2=19]="FLOAT8E5M2",n[n.FLOAT8E5M2FNUZ=20]="FLOAT8E5M2FNUZ"})(t||(e.TensorDataType=t={}))}),Jn=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,o,r,i){i===void 0&&(i=r);var a=Object.getOwnPropertyDescriptor(o,r);(!a||("get"in a?!o.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(p,i,a)}:function(p,o,r,i){i===void 0&&(i=r),p[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,o){Object.defineProperty(p,"default",{enumerable:!0,value:o})}:function(p,o){p.default=o}),s=e&&e.__importStar||(function(){var p=function(o){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var a in r)Object.prototype.hasOwnProperty.call(r,a)&&(i[i.length]=a);return i},p(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=p(o),a=0;a<i.length;a++)i[a]!=="default"&&t(r,o,i[a]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Tensor=void 0;var l=s(he()),u=Zn(),d=class Ke{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsTensor(o,r){return(r||new Ke).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsTensor(o,r){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(r||new Ke).__init(o.readInt32(o.position())+o.position(),o)}name(o){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,o):null}docString(o){let r=this.bb.__offset(this.bb_pos,6);return r?this.bb.__string(this.bb_pos+r,o):null}dims(o){let r=this.bb.__offset(this.bb_pos,8);return r?this.bb.readInt64(this.bb.__vector(this.bb_pos+r)+o*8):BigInt(0)}dimsLength(){let o=this.bb.__offset(this.bb_pos,8);return o?this.bb.__vector_len(this.bb_pos+o):0}dataType(){let o=this.bb.__offset(this.bb_pos,10);return o?this.bb.readInt32(this.bb_pos+o):u.TensorDataType.UNDEFINED}rawData(o){let r=this.bb.__offset(this.bb_pos,12);return r?this.bb.readUint8(this.bb.__vector(this.bb_pos+r)+o):0}rawDataLength(){let o=this.bb.__offset(this.bb_pos,12);return o?this.bb.__vector_len(this.bb_pos+o):0}rawDataArray(){let o=this.bb.__offset(this.bb_pos,12);return o?new Uint8Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+o),this.bb.__vector_len(this.bb_pos+o)):null}stringData(o,r){let i=this.bb.__offset(this.bb_pos,14);return i?this.bb.__string(this.bb.__vector(this.bb_pos+i)+o*4,r):null}stringDataLength(){let o=this.bb.__offset(this.bb_pos,14);return o?this.bb.__vector_len(this.bb_pos+o):0}externalDataOffset(){let o=this.bb.__offset(this.bb_pos,16);return o?this.bb.readInt64(this.bb_pos+o):BigInt("-1")}static startTensor(o){o.startObject(7)}static addName(o,r){o.addFieldOffset(0,r,0)}static addDocString(o,r){o.addFieldOffset(1,r,0)}static addDims(o,r){o.addFieldOffset(2,r,0)}static createDimsVector(o,r){o.startVector(8,r.length,8);for(let i=r.length-1;i>=0;i--)o.addInt64(r[i]);return o.endVector()}static startDimsVector(o,r){o.startVector(8,r,8)}static addDataType(o,r){o.addFieldInt32(3,r,u.TensorDataType.UNDEFINED)}static addRawData(o,r){o.addFieldOffset(4,r,0)}static createRawDataVector(o,r){o.startVector(1,r.length,1);for(let i=r.length-1;i>=0;i--)o.addInt8(r[i]);return o.endVector()}static startRawDataVector(o,r){o.startVector(1,r,1)}static addStringData(o,r){o.addFieldOffset(5,r,0)}static createStringDataVector(o,r){o.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)o.addOffset(r[i]);return o.endVector()}static startStringDataVector(o,r){o.startVector(4,r,4)}static addExternalDataOffset(o,r){o.addFieldInt64(6,r,BigInt("-1"))}static endTensor(o){return o.endObject()}static createTensor(o,r,i,a,c,h,f,g){return Ke.startTensor(o),Ke.addName(o,r),Ke.addDocString(o,i),Ke.addDims(o,a),Ke.addDataType(o,c),Ke.addRawData(o,h),Ke.addStringData(o,f),Ke.addExternalDataOffset(o,g),Ke.endTensor(o)}};e.Tensor=d}),hf=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,o,r,i){i===void 0&&(i=r);var a=Object.getOwnPropertyDescriptor(o,r);(!a||("get"in a?!o.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(p,i,a)}:function(p,o,r,i){i===void 0&&(i=r),p[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,o){Object.defineProperty(p,"default",{enumerable:!0,value:o})}:function(p,o){p.default=o}),s=e&&e.__importStar||(function(){var p=function(o){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var a in r)Object.prototype.hasOwnProperty.call(r,a)&&(i[i.length]=a);return i},p(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=p(o),a=0;a<i.length;a++)i[a]!=="default"&&t(r,o,i[a]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.SparseTensor=void 0;var l=s(he()),u=Jn(),d=class qo{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsSparseTensor(o,r){return(r||new qo).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsSparseTensor(o,r){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(r||new qo).__init(o.readInt32(o.position())+o.position(),o)}values(o){let r=this.bb.__offset(this.bb_pos,4);return r?(o||new u.Tensor).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}indices(o){let r=this.bb.__offset(this.bb_pos,6);return r?(o||new u.Tensor).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}dims(o){let r=this.bb.__offset(this.bb_pos,8);return r?this.bb.readInt64(this.bb.__vector(this.bb_pos+r)+o*8):BigInt(0)}dimsLength(){let o=this.bb.__offset(this.bb_pos,8);return o?this.bb.__vector_len(this.bb_pos+o):0}static startSparseTensor(o){o.startObject(3)}static addValues(o,r){o.addFieldOffset(0,r,0)}static addIndices(o,r){o.addFieldOffset(1,r,0)}static addDims(o,r){o.addFieldOffset(2,r,0)}static createDimsVector(o,r){o.startVector(8,r.length,8);for(let i=r.length-1;i>=0;i--)o.addInt64(r[i]);return o.endVector()}static startDimsVector(o,r){o.startVector(8,r,8)}static endSparseTensor(o){return o.endObject()}};e.SparseTensor=d}),ff=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(o,r,i,a){a===void 0&&(a=i);var c=Object.getOwnPropertyDescriptor(r,i);(!c||("get"in c?!r.__esModule:c.writable||c.configurable))&&(c={enumerable:!0,get:function(){return r[i]}}),Object.defineProperty(o,a,c)}:function(o,r,i,a){a===void 0&&(a=i),o[a]=r[i]}),n=e&&e.__setModuleDefault||(Object.create?function(o,r){Object.defineProperty(o,"default",{enumerable:!0,value:r})}:function(o,r){o.default=r}),s=e&&e.__importStar||(function(){var o=function(r){return o=Object.getOwnPropertyNames||function(i){var a=[];for(var c in i)Object.prototype.hasOwnProperty.call(i,c)&&(a[a.length]=c);return a},o(r)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=o(r),c=0;c<a.length;c++)a[c]!=="default"&&t(i,r,a[c]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.MapType=void 0;var l=s(he()),u=Zn(),d=Qn(),p=class Go{constructor(){this.bb=null,this.bb_pos=0}__init(r,i){return this.bb_pos=r,this.bb=i,this}static getRootAsMapType(r,i){return(i||new Go).__init(r.readInt32(r.position())+r.position(),r)}static getSizePrefixedRootAsMapType(r,i){return r.setPosition(r.position()+l.SIZE_PREFIX_LENGTH),(i||new Go).__init(r.readInt32(r.position())+r.position(),r)}keyType(){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.readInt32(this.bb_pos+r):u.TensorDataType.UNDEFINED}valueType(r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new d.TypeInfo).__init(this.bb.__indirect(this.bb_pos+i),this.bb):null}static startMapType(r){r.startObject(2)}static addKeyType(r,i){r.addFieldInt32(0,i,u.TensorDataType.UNDEFINED)}static addValueType(r,i){r.addFieldOffset(1,i,0)}static endMapType(r){return r.endObject()}};e.MapType=p}),gf=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,o,r,i){i===void 0&&(i=r);var a=Object.getOwnPropertyDescriptor(o,r);(!a||("get"in a?!o.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(p,i,a)}:function(p,o,r,i){i===void 0&&(i=r),p[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,o){Object.defineProperty(p,"default",{enumerable:!0,value:o})}:function(p,o){p.default=o}),s=e&&e.__importStar||(function(){var p=function(o){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var a in r)Object.prototype.hasOwnProperty.call(r,a)&&(i[i.length]=a);return i},p(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=p(o),a=0;a<i.length;a++)i[a]!=="default"&&t(r,o,i[a]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.SequenceType=void 0;var l=s(he()),u=Qn(),d=class br{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsSequenceType(o,r){return(r||new br).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsSequenceType(o,r){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(r||new br).__init(o.readInt32(o.position())+o.position(),o)}elemType(o){let r=this.bb.__offset(this.bb_pos,4);return r?(o||new u.TypeInfo).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}static startSequenceType(o){o.startObject(1)}static addElemType(o,r){o.addFieldOffset(0,r,0)}static endSequenceType(o){return o.endObject()}static createSequenceType(o,r){return br.startSequenceType(o),br.addElemType(o,r),br.endSequenceType(o)}};e.SequenceType=d}),mf=H(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.DimensionValueType=void 0;var t;(function(n){n[n.UNKNOWN=0]="UNKNOWN",n[n.VALUE=1]="VALUE",n[n.PARAM=2]="PARAM"})(t||(e.DimensionValueType=t={}))}),bf=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,o,r,i){i===void 0&&(i=r);var a=Object.getOwnPropertyDescriptor(o,r);(!a||("get"in a?!o.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(p,i,a)}:function(p,o,r,i){i===void 0&&(i=r),p[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,o){Object.defineProperty(p,"default",{enumerable:!0,value:o})}:function(p,o){p.default=o}),s=e&&e.__importStar||(function(){var p=function(o){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var a in r)Object.prototype.hasOwnProperty.call(r,a)&&(i[i.length]=a);return i},p(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=p(o),a=0;a<i.length;a++)i[a]!=="default"&&t(r,o,i[a]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DimensionValue=void 0;var l=s(he()),u=mf(),d=class St{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsDimensionValue(o,r){return(r||new St).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsDimensionValue(o,r){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(r||new St).__init(o.readInt32(o.position())+o.position(),o)}dimType(){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.readInt8(this.bb_pos+o):u.DimensionValueType.UNKNOWN}dimValue(){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.readInt64(this.bb_pos+o):BigInt("0")}dimParam(o){let r=this.bb.__offset(this.bb_pos,8);return r?this.bb.__string(this.bb_pos+r,o):null}static startDimensionValue(o){o.startObject(3)}static addDimType(o,r){o.addFieldInt8(0,r,u.DimensionValueType.UNKNOWN)}static addDimValue(o,r){o.addFieldInt64(1,r,BigInt("0"))}static addDimParam(o,r){o.addFieldOffset(2,r,0)}static endDimensionValue(o){return o.endObject()}static createDimensionValue(o,r,i,a){return St.startDimensionValue(o),St.addDimType(o,r),St.addDimValue(o,i),St.addDimParam(o,a),St.endDimensionValue(o)}};e.DimensionValue=d}),yf=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,o,r,i){i===void 0&&(i=r);var a=Object.getOwnPropertyDescriptor(o,r);(!a||("get"in a?!o.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(p,i,a)}:function(p,o,r,i){i===void 0&&(i=r),p[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,o){Object.defineProperty(p,"default",{enumerable:!0,value:o})}:function(p,o){p.default=o}),s=e&&e.__importStar||(function(){var p=function(o){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var a in r)Object.prototype.hasOwnProperty.call(r,a)&&(i[i.length]=a);return i},p(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=p(o),a=0;a<i.length;a++)i[a]!=="default"&&t(r,o,i[a]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Dimension=void 0;var l=s(he()),u=bf(),d=class Kt{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsDimension(o,r){return(r||new Kt).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsDimension(o,r){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(r||new Kt).__init(o.readInt32(o.position())+o.position(),o)}value(o){let r=this.bb.__offset(this.bb_pos,4);return r?(o||new u.DimensionValue).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}denotation(o){let r=this.bb.__offset(this.bb_pos,6);return r?this.bb.__string(this.bb_pos+r,o):null}static startDimension(o){o.startObject(2)}static addValue(o,r){o.addFieldOffset(0,r,0)}static addDenotation(o,r){o.addFieldOffset(1,r,0)}static endDimension(o){return o.endObject()}static createDimension(o,r,i){return Kt.startDimension(o),Kt.addValue(o,r),Kt.addDenotation(o,i),Kt.endDimension(o)}};e.Dimension=d}),_f=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,o,r,i){i===void 0&&(i=r);var a=Object.getOwnPropertyDescriptor(o,r);(!a||("get"in a?!o.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(p,i,a)}:function(p,o,r,i){i===void 0&&(i=r),p[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,o){Object.defineProperty(p,"default",{enumerable:!0,value:o})}:function(p,o){p.default=o}),s=e&&e.__importStar||(function(){var p=function(o){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var a in r)Object.prototype.hasOwnProperty.call(r,a)&&(i[i.length]=a);return i},p(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=p(o),a=0;a<i.length;a++)i[a]!=="default"&&t(r,o,i[a]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Shape=void 0;var l=s(he()),u=yf(),d=class yr{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsShape(o,r){return(r||new yr).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsShape(o,r){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(r||new yr).__init(o.readInt32(o.position())+o.position(),o)}dim(o,r){let i=this.bb.__offset(this.bb_pos,4);return i?(r||new u.Dimension).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+o*4),this.bb):null}dimLength(){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.__vector_len(this.bb_pos+o):0}static startShape(o){o.startObject(1)}static addDim(o,r){o.addFieldOffset(0,r,0)}static createDimVector(o,r){o.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)o.addOffset(r[i]);return o.endVector()}static startDimVector(o,r){o.startVector(4,r,4)}static endShape(o){return o.endObject()}static createShape(o,r){return yr.startShape(o),yr.addDim(o,r),yr.endShape(o)}};e.Shape=d}),vf=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(o,r,i,a){a===void 0&&(a=i);var c=Object.getOwnPropertyDescriptor(r,i);(!c||("get"in c?!r.__esModule:c.writable||c.configurable))&&(c={enumerable:!0,get:function(){return r[i]}}),Object.defineProperty(o,a,c)}:function(o,r,i,a){a===void 0&&(a=i),o[a]=r[i]}),n=e&&e.__setModuleDefault||(Object.create?function(o,r){Object.defineProperty(o,"default",{enumerable:!0,value:r})}:function(o,r){o.default=r}),s=e&&e.__importStar||(function(){var o=function(r){return o=Object.getOwnPropertyNames||function(i){var a=[];for(var c in i)Object.prototype.hasOwnProperty.call(i,c)&&(a[a.length]=c);return a},o(r)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=o(r),c=0;c<a.length;c++)a[c]!=="default"&&t(i,r,a[c]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.TensorTypeAndShape=void 0;var l=s(he()),u=_f(),d=Zn(),p=class Ho{constructor(){this.bb=null,this.bb_pos=0}__init(r,i){return this.bb_pos=r,this.bb=i,this}static getRootAsTensorTypeAndShape(r,i){return(i||new Ho).__init(r.readInt32(r.position())+r.position(),r)}static getSizePrefixedRootAsTensorTypeAndShape(r,i){return r.setPosition(r.position()+l.SIZE_PREFIX_LENGTH),(i||new Ho).__init(r.readInt32(r.position())+r.position(),r)}elemType(){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.readInt32(this.bb_pos+r):d.TensorDataType.UNDEFINED}shape(r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new u.Shape).__init(this.bb.__indirect(this.bb_pos+i),this.bb):null}static startTensorTypeAndShape(r){r.startObject(2)}static addElemType(r,i){r.addFieldInt32(0,i,d.TensorDataType.UNDEFINED)}static addShape(r,i){r.addFieldOffset(1,i,0)}static endTensorTypeAndShape(r){return r.endObject()}};e.TensorTypeAndShape=p}),wf=H(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.TypeInfoValue=void 0,e.unionToTypeInfoValue=u,e.unionListToTypeInfoValue=d;var t=ff(),n=gf(),s=vf(),l;(function(p){p[p.NONE=0]="NONE",p[p.tensor_type=1]="tensor_type",p[p.sequence_type=2]="sequence_type",p[p.map_type=3]="map_type"})(l||(e.TypeInfoValue=l={}));function u(p,o){switch(l[p]){case"NONE":return null;case"tensor_type":return o(new s.TensorTypeAndShape);case"sequence_type":return o(new n.SequenceType);case"map_type":return o(new t.MapType);default:return null}}function d(p,o,r){switch(l[p]){case"NONE":return null;case"tensor_type":return o(r,new s.TensorTypeAndShape);case"sequence_type":return o(r,new n.SequenceType);case"map_type":return o(r,new t.MapType);default:return null}}}),Qn=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,o,r,i){i===void 0&&(i=r);var a=Object.getOwnPropertyDescriptor(o,r);(!a||("get"in a?!o.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(p,i,a)}:function(p,o,r,i){i===void 0&&(i=r),p[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,o){Object.defineProperty(p,"default",{enumerable:!0,value:o})}:function(p,o){p.default=o}),s=e&&e.__importStar||(function(){var p=function(o){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var a in r)Object.prototype.hasOwnProperty.call(r,a)&&(i[i.length]=a);return i},p(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=p(o),a=0;a<i.length;a++)i[a]!=="default"&&t(r,o,i[a]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.TypeInfo=void 0;var l=s(he()),u=wf(),d=class Ot{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsTypeInfo(o,r){return(r||new Ot).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsTypeInfo(o,r){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(r||new Ot).__init(o.readInt32(o.position())+o.position(),o)}denotation(o){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,o):null}valueType(){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.readUint8(this.bb_pos+o):u.TypeInfoValue.NONE}value(o){let r=this.bb.__offset(this.bb_pos,8);return r?this.bb.__union(o,this.bb_pos+r):null}static startTypeInfo(o){o.startObject(3)}static addDenotation(o,r){o.addFieldOffset(0,r,0)}static addValueType(o,r){o.addFieldInt8(1,r,u.TypeInfoValue.NONE)}static addValue(o,r){o.addFieldOffset(2,r,0)}static endTypeInfo(o){return o.endObject()}static createTypeInfo(o,r,i,a){return Ot.startTypeInfo(o),Ot.addDenotation(o,r),Ot.addValueType(o,i),Ot.addValue(o,a),Ot.endTypeInfo(o)}};e.TypeInfo=d}),xf=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,o,r,i){i===void 0&&(i=r);var a=Object.getOwnPropertyDescriptor(o,r);(!a||("get"in a?!o.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(p,i,a)}:function(p,o,r,i){i===void 0&&(i=r),p[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,o){Object.defineProperty(p,"default",{enumerable:!0,value:o})}:function(p,o){p.default=o}),s=e&&e.__importStar||(function(){var p=function(o){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var a in r)Object.prototype.hasOwnProperty.call(r,a)&&(i[i.length]=a);return i},p(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=p(o),a=0;a<i.length;a++)i[a]!=="default"&&t(r,o,i[a]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.ValueInfo=void 0;var l=s(he()),u=Qn(),d=class Wo{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsValueInfo(o,r){return(r||new Wo).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsValueInfo(o,r){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(r||new Wo).__init(o.readInt32(o.position())+o.position(),o)}name(o){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,o):null}docString(o){let r=this.bb.__offset(this.bb_pos,6);return r?this.bb.__string(this.bb_pos+r,o):null}type(o){let r=this.bb.__offset(this.bb_pos,8);return r?(o||new u.TypeInfo).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}static startValueInfo(o){o.startObject(3)}static addName(o,r){o.addFieldOffset(0,r,0)}static addDocString(o,r){o.addFieldOffset(1,r,0)}static addType(o,r){o.addFieldOffset(2,r,0)}static endValueInfo(o){return o.endObject()}};e.ValueInfo=d}),qa=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,h,f,g){g===void 0&&(g=f);var b=Object.getOwnPropertyDescriptor(h,f);(!b||("get"in b?!h.__esModule:b.writable||b.configurable))&&(b={enumerable:!0,get:function(){return h[f]}}),Object.defineProperty(c,g,b)}:function(c,h,f,g){g===void 0&&(g=f),c[g]=h[f]}),n=e&&e.__setModuleDefault||(Object.create?function(c,h){Object.defineProperty(c,"default",{enumerable:!0,value:h})}:function(c,h){c.default=h}),s=e&&e.__importStar||(function(){var c=function(h){return c=Object.getOwnPropertyNames||function(f){var g=[];for(var b in f)Object.prototype.hasOwnProperty.call(f,b)&&(g[g.length]=b);return g},c(h)};return function(h){if(h&&h.__esModule)return h;var f={};if(h!=null)for(var g=c(h),b=0;b<g.length;b++)g[b]!=="default"&&t(f,h,g[b]);return n(f,h),f}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Graph=void 0;var l=s(he()),u=af(),d=uf(),p=cf(),o=hf(),r=Jn(),i=xf(),a=class Ko{constructor(){this.bb=null,this.bb_pos=0}__init(h,f){return this.bb_pos=h,this.bb=f,this}static getRootAsGraph(h,f){return(f||new Ko).__init(h.readInt32(h.position())+h.position(),h)}static getSizePrefixedRootAsGraph(h,f){return h.setPosition(h.position()+l.SIZE_PREFIX_LENGTH),(f||new Ko).__init(h.readInt32(h.position())+h.position(),h)}initializers(h,f){let g=this.bb.__offset(this.bb_pos,4);return g?(f||new r.Tensor).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+g)+h*4),this.bb):null}initializersLength(){let h=this.bb.__offset(this.bb_pos,4);return h?this.bb.__vector_len(this.bb_pos+h):0}nodeArgs(h,f){let g=this.bb.__offset(this.bb_pos,6);return g?(f||new i.ValueInfo).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+g)+h*4),this.bb):null}nodeArgsLength(){let h=this.bb.__offset(this.bb_pos,6);return h?this.bb.__vector_len(this.bb_pos+h):0}nodes(h,f){let g=this.bb.__offset(this.bb_pos,8);return g?(f||new u.Node).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+g)+h*4),this.bb):null}nodesLength(){let h=this.bb.__offset(this.bb_pos,8);return h?this.bb.__vector_len(this.bb_pos+h):0}maxNodeIndex(){let h=this.bb.__offset(this.bb_pos,10);return h?this.bb.readUint32(this.bb_pos+h):0}nodeEdges(h,f){let g=this.bb.__offset(this.bb_pos,12);return g?(f||new d.NodeEdge).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+g)+h*4),this.bb):null}nodeEdgesLength(){let h=this.bb.__offset(this.bb_pos,12);return h?this.bb.__vector_len(this.bb_pos+h):0}inputs(h,f){let g=this.bb.__offset(this.bb_pos,14);return g?this.bb.__string(this.bb.__vector(this.bb_pos+g)+h*4,f):null}inputsLength(){let h=this.bb.__offset(this.bb_pos,14);return h?this.bb.__vector_len(this.bb_pos+h):0}outputs(h,f){let g=this.bb.__offset(this.bb_pos,16);return g?this.bb.__string(this.bb.__vector(this.bb_pos+g)+h*4,f):null}outputsLength(){let h=this.bb.__offset(this.bb_pos,16);return h?this.bb.__vector_len(this.bb_pos+h):0}sparseInitializers(h,f){let g=this.bb.__offset(this.bb_pos,18);return g?(f||new o.SparseTensor).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+g)+h*4),this.bb):null}sparseInitializersLength(){let h=this.bb.__offset(this.bb_pos,18);return h?this.bb.__vector_len(this.bb_pos+h):0}runtimeOptimizations(h){let f=this.bb.__offset(this.bb_pos,20);return f?(h||new p.RuntimeOptimizations).__init(this.bb.__indirect(this.bb_pos+f),this.bb):null}static startGraph(h){h.startObject(9)}static addInitializers(h,f){h.addFieldOffset(0,f,0)}static createInitializersVector(h,f){h.startVector(4,f.length,4);for(let g=f.length-1;g>=0;g--)h.addOffset(f[g]);return h.endVector()}static startInitializersVector(h,f){h.startVector(4,f,4)}static addNodeArgs(h,f){h.addFieldOffset(1,f,0)}static createNodeArgsVector(h,f){h.startVector(4,f.length,4);for(let g=f.length-1;g>=0;g--)h.addOffset(f[g]);return h.endVector()}static startNodeArgsVector(h,f){h.startVector(4,f,4)}static addNodes(h,f){h.addFieldOffset(2,f,0)}static createNodesVector(h,f){h.startVector(4,f.length,4);for(let g=f.length-1;g>=0;g--)h.addOffset(f[g]);return h.endVector()}static startNodesVector(h,f){h.startVector(4,f,4)}static addMaxNodeIndex(h,f){h.addFieldInt32(3,f,0)}static addNodeEdges(h,f){h.addFieldOffset(4,f,0)}static createNodeEdgesVector(h,f){h.startVector(4,f.length,4);for(let g=f.length-1;g>=0;g--)h.addOffset(f[g]);return h.endVector()}static startNodeEdgesVector(h,f){h.startVector(4,f,4)}static addInputs(h,f){h.addFieldOffset(5,f,0)}static createInputsVector(h,f){h.startVector(4,f.length,4);for(let g=f.length-1;g>=0;g--)h.addOffset(f[g]);return h.endVector()}static startInputsVector(h,f){h.startVector(4,f,4)}static addOutputs(h,f){h.addFieldOffset(6,f,0)}static createOutputsVector(h,f){h.startVector(4,f.length,4);for(let g=f.length-1;g>=0;g--)h.addOffset(f[g]);return h.endVector()}static startOutputsVector(h,f){h.startVector(4,f,4)}static addSparseInitializers(h,f){h.addFieldOffset(7,f,0)}static createSparseInitializersVector(h,f){h.startVector(4,f.length,4);for(let g=f.length-1;g>=0;g--)h.addOffset(f[g]);return h.endVector()}static startSparseInitializersVector(h,f){h.startVector(4,f,4)}static addRuntimeOptimizations(h,f){h.addFieldOffset(8,f,0)}static endGraph(h){return h.endObject()}};e.Graph=a}),$f=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(r,i,a,c){c===void 0&&(c=a);var h=Object.getOwnPropertyDescriptor(i,a);(!h||("get"in h?!i.__esModule:h.writable||h.configurable))&&(h={enumerable:!0,get:function(){return i[a]}}),Object.defineProperty(r,c,h)}:function(r,i,a,c){c===void 0&&(c=a),r[c]=i[a]}),n=e&&e.__setModuleDefault||(Object.create?function(r,i){Object.defineProperty(r,"default",{enumerable:!0,value:i})}:function(r,i){r.default=i}),s=e&&e.__importStar||(function(){var r=function(i){return r=Object.getOwnPropertyNames||function(a){var c=[];for(var h in a)Object.prototype.hasOwnProperty.call(a,h)&&(c[c.length]=h);return c},r(i)};return function(i){if(i&&i.__esModule)return i;var a={};if(i!=null)for(var c=r(i),h=0;h<c.length;h++)c[h]!=="default"&&t(a,i,c[h]);return n(a,i),a}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Attribute=void 0;var l=s(he()),u=nf(),d=qa(),p=Jn(),o=class Xo{constructor(){this.bb=null,this.bb_pos=0}__init(i,a){return this.bb_pos=i,this.bb=a,this}static getRootAsAttribute(i,a){return(a||new Xo).__init(i.readInt32(i.position())+i.position(),i)}static getSizePrefixedRootAsAttribute(i,a){return i.setPosition(i.position()+l.SIZE_PREFIX_LENGTH),(a||new Xo).__init(i.readInt32(i.position())+i.position(),i)}name(i){let a=this.bb.__offset(this.bb_pos,4);return a?this.bb.__string(this.bb_pos+a,i):null}docString(i){let a=this.bb.__offset(this.bb_pos,6);return a?this.bb.__string(this.bb_pos+a,i):null}type(){let i=this.bb.__offset(this.bb_pos,8);return i?this.bb.readInt32(this.bb_pos+i):u.AttributeType.UNDEFINED}f(){let i=this.bb.__offset(this.bb_pos,10);return i?this.bb.readFloat32(this.bb_pos+i):0}i(){let i=this.bb.__offset(this.bb_pos,12);return i?this.bb.readInt64(this.bb_pos+i):BigInt("0")}s(i){let a=this.bb.__offset(this.bb_pos,14);return a?this.bb.__string(this.bb_pos+a,i):null}t(i){let a=this.bb.__offset(this.bb_pos,16);return a?(i||new p.Tensor).__init(this.bb.__indirect(this.bb_pos+a),this.bb):null}g(i){let a=this.bb.__offset(this.bb_pos,18);return a?(i||new d.Graph).__init(this.bb.__indirect(this.bb_pos+a),this.bb):null}floats(i){let a=this.bb.__offset(this.bb_pos,20);return a?this.bb.readFloat32(this.bb.__vector(this.bb_pos+a)+i*4):0}floatsLength(){let i=this.bb.__offset(this.bb_pos,20);return i?this.bb.__vector_len(this.bb_pos+i):0}floatsArray(){let i=this.bb.__offset(this.bb_pos,20);return i?new Float32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+i),this.bb.__vector_len(this.bb_pos+i)):null}ints(i){let a=this.bb.__offset(this.bb_pos,22);return a?this.bb.readInt64(this.bb.__vector(this.bb_pos+a)+i*8):BigInt(0)}intsLength(){let i=this.bb.__offset(this.bb_pos,22);return i?this.bb.__vector_len(this.bb_pos+i):0}strings(i,a){let c=this.bb.__offset(this.bb_pos,24);return c?this.bb.__string(this.bb.__vector(this.bb_pos+c)+i*4,a):null}stringsLength(){let i=this.bb.__offset(this.bb_pos,24);return i?this.bb.__vector_len(this.bb_pos+i):0}tensors(i,a){let c=this.bb.__offset(this.bb_pos,26);return c?(a||new p.Tensor).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+c)+i*4),this.bb):null}tensorsLength(){let i=this.bb.__offset(this.bb_pos,26);return i?this.bb.__vector_len(this.bb_pos+i):0}graphs(i,a){let c=this.bb.__offset(this.bb_pos,28);return c?(a||new d.Graph).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+c)+i*4),this.bb):null}graphsLength(){let i=this.bb.__offset(this.bb_pos,28);return i?this.bb.__vector_len(this.bb_pos+i):0}static startAttribute(i){i.startObject(13)}static addName(i,a){i.addFieldOffset(0,a,0)}static addDocString(i,a){i.addFieldOffset(1,a,0)}static addType(i,a){i.addFieldInt32(2,a,u.AttributeType.UNDEFINED)}static addF(i,a){i.addFieldFloat32(3,a,0)}static addI(i,a){i.addFieldInt64(4,a,BigInt("0"))}static addS(i,a){i.addFieldOffset(5,a,0)}static addT(i,a){i.addFieldOffset(6,a,0)}static addG(i,a){i.addFieldOffset(7,a,0)}static addFloats(i,a){i.addFieldOffset(8,a,0)}static createFloatsVector(i,a){i.startVector(4,a.length,4);for(let c=a.length-1;c>=0;c--)i.addFloat32(a[c]);return i.endVector()}static startFloatsVector(i,a){i.startVector(4,a,4)}static addInts(i,a){i.addFieldOffset(9,a,0)}static createIntsVector(i,a){i.startVector(8,a.length,8);for(let c=a.length-1;c>=0;c--)i.addInt64(a[c]);return i.endVector()}static startIntsVector(i,a){i.startVector(8,a,8)}static addStrings(i,a){i.addFieldOffset(10,a,0)}static createStringsVector(i,a){i.startVector(4,a.length,4);for(let c=a.length-1;c>=0;c--)i.addOffset(a[c]);return i.endVector()}static startStringsVector(i,a){i.startVector(4,a,4)}static addTensors(i,a){i.addFieldOffset(11,a,0)}static createTensorsVector(i,a){i.startVector(4,a.length,4);for(let c=a.length-1;c>=0;c--)i.addOffset(a[c]);return i.endVector()}static startTensorsVector(i,a){i.startVector(4,a,4)}static addGraphs(i,a){i.addFieldOffset(12,a,0)}static createGraphsVector(i,a){i.startVector(4,a.length,4);for(let c=a.length-1;c>=0;c--)i.addOffset(a[c]);return i.endVector()}static startGraphsVector(i,a){i.startVector(4,a,4)}static endAttribute(i){return i.endObject()}};e.Attribute=o}),Tf=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,p,o,r){r===void 0&&(r=o);var i=Object.getOwnPropertyDescriptor(p,o);(!i||("get"in i?!p.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return p[o]}}),Object.defineProperty(d,r,i)}:function(d,p,o,r){r===void 0&&(r=o),d[r]=p[o]}),n=e&&e.__setModuleDefault||(Object.create?function(d,p){Object.defineProperty(d,"default",{enumerable:!0,value:p})}:function(d,p){d.default=p}),s=e&&e.__importStar||(function(){var d=function(p){return d=Object.getOwnPropertyNames||function(o){var r=[];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(r[r.length]=i);return r},d(p)};return function(p){if(p&&p.__esModule)return p;var o={};if(p!=null)for(var r=d(p),i=0;i<r.length;i++)r[i]!=="default"&&t(o,p,r[i]);return n(o,p),o}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedKernelCreateInfos=void 0;var l=s(he()),u=class Xt{constructor(){this.bb=null,this.bb_pos=0}__init(p,o){return this.bb_pos=p,this.bb=o,this}static getRootAsDeprecatedKernelCreateInfos(p,o){return(o||new Xt).__init(p.readInt32(p.position())+p.position(),p)}static getSizePrefixedRootAsDeprecatedKernelCreateInfos(p,o){return p.setPosition(p.position()+l.SIZE_PREFIX_LENGTH),(o||new Xt).__init(p.readInt32(p.position())+p.position(),p)}nodeIndices(p){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.readUint32(this.bb.__vector(this.bb_pos+o)+p*4):0}nodeIndicesLength(){let p=this.bb.__offset(this.bb_pos,4);return p?this.bb.__vector_len(this.bb_pos+p):0}nodeIndicesArray(){let p=this.bb.__offset(this.bb_pos,4);return p?new Uint32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+p),this.bb.__vector_len(this.bb_pos+p)):null}kernelDefHashes(p){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.readUint64(this.bb.__vector(this.bb_pos+o)+p*8):BigInt(0)}kernelDefHashesLength(){let p=this.bb.__offset(this.bb_pos,6);return p?this.bb.__vector_len(this.bb_pos+p):0}static startDeprecatedKernelCreateInfos(p){p.startObject(2)}static addNodeIndices(p,o){p.addFieldOffset(0,o,0)}static createNodeIndicesVector(p,o){p.startVector(4,o.length,4);for(let r=o.length-1;r>=0;r--)p.addInt32(o[r]);return p.endVector()}static startNodeIndicesVector(p,o){p.startVector(4,o,4)}static addKernelDefHashes(p,o){p.addFieldOffset(1,o,0)}static createKernelDefHashesVector(p,o){p.startVector(8,o.length,8);for(let r=o.length-1;r>=0;r--)p.addInt64(o[r]);return p.endVector()}static startKernelDefHashesVector(p,o){p.startVector(8,o,8)}static endDeprecatedKernelCreateInfos(p){return p.endObject()}static createDeprecatedKernelCreateInfos(p,o,r){return Xt.startDeprecatedKernelCreateInfos(p),Xt.addNodeIndices(p,o),Xt.addKernelDefHashes(p,r),Xt.endDeprecatedKernelCreateInfos(p)}};e.DeprecatedKernelCreateInfos=u}),vv=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,p,o,r){r===void 0&&(r=o);var i=Object.getOwnPropertyDescriptor(p,o);(!i||("get"in i?!p.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return p[o]}}),Object.defineProperty(d,r,i)}:function(d,p,o,r){r===void 0&&(r=o),d[r]=p[o]}),n=e&&e.__setModuleDefault||(Object.create?function(d,p){Object.defineProperty(d,"default",{enumerable:!0,value:p})}:function(d,p){d.default=p}),s=e&&e.__importStar||(function(){var d=function(p){return d=Object.getOwnPropertyNames||function(o){var r=[];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(r[r.length]=i);return r},d(p)};return function(p){if(p&&p.__esModule)return p;var o={};if(p!=null)for(var r=d(p),i=0;i<r.length;i++)r[i]!=="default"&&t(o,p,r[i]);return n(o,p),o}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedNodeIndexAndKernelDefHash=void 0;var l=s(he()),u=class Zt{constructor(){this.bb=null,this.bb_pos=0}__init(p,o){return this.bb_pos=p,this.bb=o,this}static getRootAsDeprecatedNodeIndexAndKernelDefHash(p,o){return(o||new Zt).__init(p.readInt32(p.position())+p.position(),p)}static getSizePrefixedRootAsDeprecatedNodeIndexAndKernelDefHash(p,o){return p.setPosition(p.position()+l.SIZE_PREFIX_LENGTH),(o||new Zt).__init(p.readInt32(p.position())+p.position(),p)}nodeIndex(){let p=this.bb.__offset(this.bb_pos,4);return p?this.bb.readUint32(this.bb_pos+p):0}kernelDefHash(){let p=this.bb.__offset(this.bb_pos,6);return p?this.bb.readUint64(this.bb_pos+p):BigInt("0")}static startDeprecatedNodeIndexAndKernelDefHash(p){p.startObject(2)}static addNodeIndex(p,o){p.addFieldInt32(0,o,0)}static addKernelDefHash(p,o){p.addFieldInt64(1,o,BigInt("0"))}static endDeprecatedNodeIndexAndKernelDefHash(p){return p.endObject()}static createDeprecatedNodeIndexAndKernelDefHash(p,o,r){return Zt.startDeprecatedNodeIndexAndKernelDefHash(p),Zt.addNodeIndex(p,o),Zt.addKernelDefHash(p,r),Zt.endDeprecatedNodeIndexAndKernelDefHash(p)}};e.DeprecatedNodeIndexAndKernelDefHash=u}),If=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,o,r,i){i===void 0&&(i=r);var a=Object.getOwnPropertyDescriptor(o,r);(!a||("get"in a?!o.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(p,i,a)}:function(p,o,r,i){i===void 0&&(i=r),p[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,o){Object.defineProperty(p,"default",{enumerable:!0,value:o})}:function(p,o){p.default=o}),s=e&&e.__importStar||(function(){var p=function(o){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var a in r)Object.prototype.hasOwnProperty.call(r,a)&&(i[i.length]=a);return i},p(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=p(o),a=0;a<i.length;a++)i[a]!=="default"&&t(r,o,i[a]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedSubGraphSessionState=void 0;var l=s(he()),u=Sf(),d=class Zo{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsDeprecatedSubGraphSessionState(o,r){return(r||new Zo).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsDeprecatedSubGraphSessionState(o,r){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(r||new Zo).__init(o.readInt32(o.position())+o.position(),o)}graphId(o){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,o):null}sessionState(o){let r=this.bb.__offset(this.bb_pos,6);return r?(o||new u.DeprecatedSessionState).__init(this.bb.__indirect(this.bb_pos+r),this.bb):null}static startDeprecatedSubGraphSessionState(o){o.startObject(2)}static addGraphId(o,r){o.addFieldOffset(0,r,0)}static addSessionState(o,r){o.addFieldOffset(1,r,0)}static endDeprecatedSubGraphSessionState(o){let r=o.endObject();return o.requiredField(r,4),r}};e.DeprecatedSubGraphSessionState=d}),Sf=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(o,r,i,a){a===void 0&&(a=i);var c=Object.getOwnPropertyDescriptor(r,i);(!c||("get"in c?!r.__esModule:c.writable||c.configurable))&&(c={enumerable:!0,get:function(){return r[i]}}),Object.defineProperty(o,a,c)}:function(o,r,i,a){a===void 0&&(a=i),o[a]=r[i]}),n=e&&e.__setModuleDefault||(Object.create?function(o,r){Object.defineProperty(o,"default",{enumerable:!0,value:r})}:function(o,r){o.default=r}),s=e&&e.__importStar||(function(){var o=function(r){return o=Object.getOwnPropertyNames||function(i){var a=[];for(var c in i)Object.prototype.hasOwnProperty.call(i,c)&&(a[a.length]=c);return a},o(r)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=o(r),c=0;c<a.length;c++)a[c]!=="default"&&t(i,r,a[c]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedSessionState=void 0;var l=s(he()),u=Tf(),d=If(),p=class Jt{constructor(){this.bb=null,this.bb_pos=0}__init(r,i){return this.bb_pos=r,this.bb=i,this}static getRootAsDeprecatedSessionState(r,i){return(i||new Jt).__init(r.readInt32(r.position())+r.position(),r)}static getSizePrefixedRootAsDeprecatedSessionState(r,i){return r.setPosition(r.position()+l.SIZE_PREFIX_LENGTH),(i||new Jt).__init(r.readInt32(r.position())+r.position(),r)}kernels(r){let i=this.bb.__offset(this.bb_pos,4);return i?(r||new u.DeprecatedKernelCreateInfos).__init(this.bb.__indirect(this.bb_pos+i),this.bb):null}subGraphSessionStates(r,i){let a=this.bb.__offset(this.bb_pos,6);return a?(i||new d.DeprecatedSubGraphSessionState).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+a)+r*4),this.bb):null}subGraphSessionStatesLength(){let r=this.bb.__offset(this.bb_pos,6);return r?this.bb.__vector_len(this.bb_pos+r):0}static startDeprecatedSessionState(r){r.startObject(2)}static addKernels(r,i){r.addFieldOffset(0,i,0)}static addSubGraphSessionStates(r,i){r.addFieldOffset(1,i,0)}static createSubGraphSessionStatesVector(r,i){r.startVector(4,i.length,4);for(let a=i.length-1;a>=0;a--)r.addOffset(i[a]);return r.endVector()}static startSubGraphSessionStatesVector(r,i){r.startVector(4,i,4)}static endDeprecatedSessionState(r){return r.endObject()}static createDeprecatedSessionState(r,i,a){return Jt.startDeprecatedSessionState(r),Jt.addKernels(r,i),Jt.addSubGraphSessionStates(r,a),Jt.endDeprecatedSessionState(r)}};e.DeprecatedSessionState=p}),Of=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,o,r,i){i===void 0&&(i=r);var a=Object.getOwnPropertyDescriptor(o,r);(!a||("get"in a?!o.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(p,i,a)}:function(p,o,r,i){i===void 0&&(i=r),p[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,o){Object.defineProperty(p,"default",{enumerable:!0,value:o})}:function(p,o){p.default=o}),s=e&&e.__importStar||(function(){var p=function(o){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var a in r)Object.prototype.hasOwnProperty.call(r,a)&&(i[i.length]=a);return i},p(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=p(o),a=0;a<i.length;a++)i[a]!=="default"&&t(r,o,i[a]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.KernelTypeStrArgsEntry=void 0;var l=s(he()),u=rf(),d=class Qt{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsKernelTypeStrArgsEntry(o,r){return(r||new Qt).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsKernelTypeStrArgsEntry(o,r){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(r||new Qt).__init(o.readInt32(o.position())+o.position(),o)}kernelTypeStr(o){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,o):null}args(o,r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new u.ArgTypeAndIndex).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+o*4),this.bb):null}argsLength(){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.__vector_len(this.bb_pos+o):0}static startKernelTypeStrArgsEntry(o){o.startObject(2)}static addKernelTypeStr(o,r){o.addFieldOffset(0,r,0)}static addArgs(o,r){o.addFieldOffset(1,r,0)}static createArgsVector(o,r){o.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)o.addOffset(r[i]);return o.endVector()}static startArgsVector(o,r){o.startVector(4,r,4)}static endKernelTypeStrArgsEntry(o){let r=o.endObject();return o.requiredField(r,4),r}static createKernelTypeStrArgsEntry(o,r,i){return Qt.startKernelTypeStrArgsEntry(o),Qt.addKernelTypeStr(o,r),Qt.addArgs(o,i),Qt.endKernelTypeStrArgsEntry(o)}};e.KernelTypeStrArgsEntry=d}),Ef=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,o,r,i){i===void 0&&(i=r);var a=Object.getOwnPropertyDescriptor(o,r);(!a||("get"in a?!o.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(p,i,a)}:function(p,o,r,i){i===void 0&&(i=r),p[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,o){Object.defineProperty(p,"default",{enumerable:!0,value:o})}:function(p,o){p.default=o}),s=e&&e.__importStar||(function(){var p=function(o){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var a in r)Object.prototype.hasOwnProperty.call(r,a)&&(i[i.length]=a);return i},p(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=p(o),a=0;a<i.length;a++)i[a]!=="default"&&t(r,o,i[a]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.OpIdKernelTypeStrArgsEntry=void 0;var l=s(he()),u=Of(),d=class Yt{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsOpIdKernelTypeStrArgsEntry(o,r){return(r||new Yt).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsOpIdKernelTypeStrArgsEntry(o,r){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(r||new Yt).__init(o.readInt32(o.position())+o.position(),o)}opId(o){let r=this.bb.__offset(this.bb_pos,4);return r?this.bb.__string(this.bb_pos+r,o):null}kernelTypeStrArgs(o,r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new u.KernelTypeStrArgsEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+o*4),this.bb):null}kernelTypeStrArgsLength(){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.__vector_len(this.bb_pos+o):0}static startOpIdKernelTypeStrArgsEntry(o){o.startObject(2)}static addOpId(o,r){o.addFieldOffset(0,r,0)}static addKernelTypeStrArgs(o,r){o.addFieldOffset(1,r,0)}static createKernelTypeStrArgsVector(o,r){o.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)o.addOffset(r[i]);return o.endVector()}static startKernelTypeStrArgsVector(o,r){o.startVector(4,r,4)}static endOpIdKernelTypeStrArgsEntry(o){let r=o.endObject();return o.requiredField(r,4),r}static createOpIdKernelTypeStrArgsEntry(o,r,i){return Yt.startOpIdKernelTypeStrArgsEntry(o),Yt.addOpId(o,r),Yt.addKernelTypeStrArgs(o,i),Yt.endOpIdKernelTypeStrArgsEntry(o)}};e.OpIdKernelTypeStrArgsEntry=d}),Pf=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,o,r,i){i===void 0&&(i=r);var a=Object.getOwnPropertyDescriptor(o,r);(!a||("get"in a?!o.__esModule:a.writable||a.configurable))&&(a={enumerable:!0,get:function(){return o[r]}}),Object.defineProperty(p,i,a)}:function(p,o,r,i){i===void 0&&(i=r),p[i]=o[r]}),n=e&&e.__setModuleDefault||(Object.create?function(p,o){Object.defineProperty(p,"default",{enumerable:!0,value:o})}:function(p,o){p.default=o}),s=e&&e.__importStar||(function(){var p=function(o){return p=Object.getOwnPropertyNames||function(r){var i=[];for(var a in r)Object.prototype.hasOwnProperty.call(r,a)&&(i[i.length]=a);return i},p(o)};return function(o){if(o&&o.__esModule)return o;var r={};if(o!=null)for(var i=p(o),a=0;a<i.length;a++)i[a]!=="default"&&t(r,o,i[a]);return n(r,o),r}})();Object.defineProperty(e,"__esModule",{value:!0}),e.KernelTypeStrResolver=void 0;var l=s(he()),u=Ef(),d=class _r{constructor(){this.bb=null,this.bb_pos=0}__init(o,r){return this.bb_pos=o,this.bb=r,this}static getRootAsKernelTypeStrResolver(o,r){return(r||new _r).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsKernelTypeStrResolver(o,r){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(r||new _r).__init(o.readInt32(o.position())+o.position(),o)}opKernelTypeStrArgs(o,r){let i=this.bb.__offset(this.bb_pos,4);return i?(r||new u.OpIdKernelTypeStrArgsEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+o*4),this.bb):null}opKernelTypeStrArgsLength(){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.__vector_len(this.bb_pos+o):0}static startKernelTypeStrResolver(o){o.startObject(1)}static addOpKernelTypeStrArgs(o,r){o.addFieldOffset(0,r,0)}static createOpKernelTypeStrArgsVector(o,r){o.startVector(4,r.length,4);for(let i=r.length-1;i>=0;i--)o.addOffset(r[i]);return o.endVector()}static startOpKernelTypeStrArgsVector(o,r){o.startVector(4,r,4)}static endKernelTypeStrResolver(o){return o.endObject()}static createKernelTypeStrResolver(o,r){return _r.startKernelTypeStrResolver(o),_r.addOpKernelTypeStrArgs(o,r),_r.endKernelTypeStrResolver(o)}};e.KernelTypeStrResolver=d}),Af=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,p,o,r){r===void 0&&(r=o);var i=Object.getOwnPropertyDescriptor(p,o);(!i||("get"in i?!p.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return p[o]}}),Object.defineProperty(d,r,i)}:function(d,p,o,r){r===void 0&&(r=o),d[r]=p[o]}),n=e&&e.__setModuleDefault||(Object.create?function(d,p){Object.defineProperty(d,"default",{enumerable:!0,value:p})}:function(d,p){d.default=p}),s=e&&e.__importStar||(function(){var d=function(p){return d=Object.getOwnPropertyNames||function(o){var r=[];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(r[r.length]=i);return r},d(p)};return function(p){if(p&&p.__esModule)return p;var o={};if(p!=null)for(var r=d(p),i=0;i<r.length;i++)r[i]!=="default"&&t(o,p,r[i]);return n(o,p),o}})();Object.defineProperty(e,"__esModule",{value:!0}),e.OperatorSetId=void 0;var l=s(he()),u=class er{constructor(){this.bb=null,this.bb_pos=0}__init(p,o){return this.bb_pos=p,this.bb=o,this}static getRootAsOperatorSetId(p,o){return(o||new er).__init(p.readInt32(p.position())+p.position(),p)}static getSizePrefixedRootAsOperatorSetId(p,o){return p.setPosition(p.position()+l.SIZE_PREFIX_LENGTH),(o||new er).__init(p.readInt32(p.position())+p.position(),p)}domain(p){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.__string(this.bb_pos+o,p):null}version(){let p=this.bb.__offset(this.bb_pos,6);return p?this.bb.readInt64(this.bb_pos+p):BigInt("0")}static startOperatorSetId(p){p.startObject(2)}static addDomain(p,o){p.addFieldOffset(0,o,0)}static addVersion(p,o){p.addFieldInt64(1,o,BigInt("0"))}static endOperatorSetId(p){return p.endObject()}static createOperatorSetId(p,o,r){return er.startOperatorSetId(p),er.addDomain(p,o),er.addVersion(p,r),er.endOperatorSetId(p)}};e.OperatorSetId=u}),kf=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,p,o,r){r===void 0&&(r=o);var i=Object.getOwnPropertyDescriptor(p,o);(!i||("get"in i?!p.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return p[o]}}),Object.defineProperty(d,r,i)}:function(d,p,o,r){r===void 0&&(r=o),d[r]=p[o]}),n=e&&e.__setModuleDefault||(Object.create?function(d,p){Object.defineProperty(d,"default",{enumerable:!0,value:p})}:function(d,p){d.default=p}),s=e&&e.__importStar||(function(){var d=function(p){return d=Object.getOwnPropertyNames||function(o){var r=[];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(r[r.length]=i);return r},d(p)};return function(p){if(p&&p.__esModule)return p;var o={};if(p!=null)for(var r=d(p),i=0;i<r.length;i++)r[i]!=="default"&&t(o,p,r[i]);return n(o,p),o}})();Object.defineProperty(e,"__esModule",{value:!0}),e.StringStringEntry=void 0;var l=s(he()),u=class tr{constructor(){this.bb=null,this.bb_pos=0}__init(p,o){return this.bb_pos=p,this.bb=o,this}static getRootAsStringStringEntry(p,o){return(o||new tr).__init(p.readInt32(p.position())+p.position(),p)}static getSizePrefixedRootAsStringStringEntry(p,o){return p.setPosition(p.position()+l.SIZE_PREFIX_LENGTH),(o||new tr).__init(p.readInt32(p.position())+p.position(),p)}key(p){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.__string(this.bb_pos+o,p):null}value(p){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.__string(this.bb_pos+o,p):null}static startStringStringEntry(p){p.startObject(2)}static addKey(p,o){p.addFieldOffset(0,o,0)}static addValue(p,o){p.addFieldOffset(1,o,0)}static endStringStringEntry(p){return p.endObject()}static createStringStringEntry(p,o,r){return tr.startStringStringEntry(p),tr.addKey(p,o),tr.addValue(p,r),tr.endStringStringEntry(p)}};e.StringStringEntry=u}),Df=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(r,i,a,c){c===void 0&&(c=a);var h=Object.getOwnPropertyDescriptor(i,a);(!h||("get"in h?!i.__esModule:h.writable||h.configurable))&&(h={enumerable:!0,get:function(){return i[a]}}),Object.defineProperty(r,c,h)}:function(r,i,a,c){c===void 0&&(c=a),r[c]=i[a]}),n=e&&e.__setModuleDefault||(Object.create?function(r,i){Object.defineProperty(r,"default",{enumerable:!0,value:i})}:function(r,i){r.default=i}),s=e&&e.__importStar||(function(){var r=function(i){return r=Object.getOwnPropertyNames||function(a){var c=[];for(var h in a)Object.prototype.hasOwnProperty.call(a,h)&&(c[c.length]=h);return c},r(i)};return function(i){if(i&&i.__esModule)return i;var a={};if(i!=null)for(var c=r(i),h=0;h<c.length;h++)c[h]!=="default"&&t(a,i,c[h]);return n(a,i),a}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Model=void 0;var l=s(he()),u=qa(),d=Af(),p=kf(),o=class Jo{constructor(){this.bb=null,this.bb_pos=0}__init(i,a){return this.bb_pos=i,this.bb=a,this}static getRootAsModel(i,a){return(a||new Jo).__init(i.readInt32(i.position())+i.position(),i)}static getSizePrefixedRootAsModel(i,a){return i.setPosition(i.position()+l.SIZE_PREFIX_LENGTH),(a||new Jo).__init(i.readInt32(i.position())+i.position(),i)}irVersion(){let i=this.bb.__offset(this.bb_pos,4);return i?this.bb.readInt64(this.bb_pos+i):BigInt("0")}opsetImport(i,a){let c=this.bb.__offset(this.bb_pos,6);return c?(a||new d.OperatorSetId).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+c)+i*4),this.bb):null}opsetImportLength(){let i=this.bb.__offset(this.bb_pos,6);return i?this.bb.__vector_len(this.bb_pos+i):0}producerName(i){let a=this.bb.__offset(this.bb_pos,8);return a?this.bb.__string(this.bb_pos+a,i):null}producerVersion(i){let a=this.bb.__offset(this.bb_pos,10);return a?this.bb.__string(this.bb_pos+a,i):null}domain(i){let a=this.bb.__offset(this.bb_pos,12);return a?this.bb.__string(this.bb_pos+a,i):null}modelVersion(){let i=this.bb.__offset(this.bb_pos,14);return i?this.bb.readInt64(this.bb_pos+i):BigInt("0")}docString(i){let a=this.bb.__offset(this.bb_pos,16);return a?this.bb.__string(this.bb_pos+a,i):null}graph(i){let a=this.bb.__offset(this.bb_pos,18);return a?(i||new u.Graph).__init(this.bb.__indirect(this.bb_pos+a),this.bb):null}graphDocString(i){let a=this.bb.__offset(this.bb_pos,20);return a?this.bb.__string(this.bb_pos+a,i):null}metadataProps(i,a){let c=this.bb.__offset(this.bb_pos,22);return c?(a||new p.StringStringEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+c)+i*4),this.bb):null}metadataPropsLength(){let i=this.bb.__offset(this.bb_pos,22);return i?this.bb.__vector_len(this.bb_pos+i):0}static startModel(i){i.startObject(10)}static addIrVersion(i,a){i.addFieldInt64(0,a,BigInt("0"))}static addOpsetImport(i,a){i.addFieldOffset(1,a,0)}static createOpsetImportVector(i,a){i.startVector(4,a.length,4);for(let c=a.length-1;c>=0;c--)i.addOffset(a[c]);return i.endVector()}static startOpsetImportVector(i,a){i.startVector(4,a,4)}static addProducerName(i,a){i.addFieldOffset(2,a,0)}static addProducerVersion(i,a){i.addFieldOffset(3,a,0)}static addDomain(i,a){i.addFieldOffset(4,a,0)}static addModelVersion(i,a){i.addFieldInt64(5,a,BigInt("0"))}static addDocString(i,a){i.addFieldOffset(6,a,0)}static addGraph(i,a){i.addFieldOffset(7,a,0)}static addGraphDocString(i,a){i.addFieldOffset(8,a,0)}static addMetadataProps(i,a){i.addFieldOffset(9,a,0)}static createMetadataPropsVector(i,a){i.startVector(4,a.length,4);for(let c=a.length-1;c>=0;c--)i.addOffset(a[c]);return i.endVector()}static startMetadataPropsVector(i,a){i.startVector(4,a,4)}static endModel(i){return i.endObject()}};e.Model=o}),wv=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(o,r,i,a){a===void 0&&(a=i);var c=Object.getOwnPropertyDescriptor(r,i);(!c||("get"in c?!r.__esModule:c.writable||c.configurable))&&(c={enumerable:!0,get:function(){return r[i]}}),Object.defineProperty(o,a,c)}:function(o,r,i,a){a===void 0&&(a=i),o[a]=r[i]}),n=e&&e.__setModuleDefault||(Object.create?function(o,r){Object.defineProperty(o,"default",{enumerable:!0,value:r})}:function(o,r){o.default=r}),s=e&&e.__importStar||(function(){var o=function(r){return o=Object.getOwnPropertyNames||function(i){var a=[];for(var c in i)Object.prototype.hasOwnProperty.call(i,c)&&(a[a.length]=c);return a},o(r)};return function(r){if(r&&r.__esModule)return r;var i={};if(r!=null)for(var a=o(r),c=0;c<a.length;c++)a[c]!=="default"&&t(i,r,a[c]);return n(i,r),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.InferenceSession=void 0;var l=s(he()),u=Pf(),d=Df(),p=class Qo{constructor(){this.bb=null,this.bb_pos=0}__init(r,i){return this.bb_pos=r,this.bb=i,this}static getRootAsInferenceSession(r,i){return(i||new Qo).__init(r.readInt32(r.position())+r.position(),r)}static getSizePrefixedRootAsInferenceSession(r,i){return r.setPosition(r.position()+l.SIZE_PREFIX_LENGTH),(i||new Qo).__init(r.readInt32(r.position())+r.position(),r)}static bufferHasIdentifier(r){return r.__has_identifier("ORTM")}ortVersion(r){let i=this.bb.__offset(this.bb_pos,4);return i?this.bb.__string(this.bb_pos+i,r):null}model(r){let i=this.bb.__offset(this.bb_pos,6);return i?(r||new d.Model).__init(this.bb.__indirect(this.bb_pos+i),this.bb):null}kernelTypeStrResolver(r){let i=this.bb.__offset(this.bb_pos,10);return i?(r||new u.KernelTypeStrResolver).__init(this.bb.__indirect(this.bb_pos+i),this.bb):null}static startInferenceSession(r){r.startObject(4)}static addOrtVersion(r,i){r.addFieldOffset(0,i,0)}static addModel(r,i){r.addFieldOffset(1,i,0)}static addKernelTypeStrResolver(r,i){r.addFieldOffset(3,i,0)}static endInferenceSession(r){return r.endObject()}static finishInferenceSessionBuffer(r,i){r.finish(i,"ORTM")}static finishSizePrefixedInferenceSessionBuffer(r,i){r.finish(i,"ORTM",!0)}};e.InferenceSession=p}),xv,$v,Yo,ot,Tv,Iv,Sv,Ov,Ev,Pv,Av,kv,zf,Nf,Dv,zv,Nv,Cv,Cf,Rv,Bv,jv,Mv,Fv,Lv,Vv,Uv,qv,Gv,Hv,Wv,Kv,Cn,Rf,Xv,Bf,Zv,Jv=I(()=>{"use strict";xv=Q(Zh()),$v=Q(rf()),Yo=Q($f()),ot=Q(nf()),Tv=Q(Tf()),Iv=Q(vv()),Sv=Q(Sf()),Ov=Q(If()),Ev=Q(yf()),Pv=Q(bf()),Av=Q(mf()),kv=Q(sf()),zf=Q(qa()),Nf=Q(wv()),Dv=Q(Of()),zv=Q(Pf()),Nv=Q(ff()),Cv=Q(Df()),Cf=Q(af()),Rv=Q(uf()),Bv=Q(of()),jv=Q(lf()),Mv=Q(Ef()),Fv=Q(Af()),Lv=Q(df()),Vv=Q(pf()),Uv=Q(cf()),qv=Q(gf()),Gv=Q(_f()),Hv=Q(hf()),Wv=Q(kf()),Kv=Q(Jn()),Cn=Q(Zn()),Rf=Q(vf()),Xv=Q(Qn()),Bf=Q(wf()),Zv=Q(xf())}),Yn=I(()=>{"use strict";Jv()}),Qv=H((e,t)=>{"use strict";t.exports=n;function n(s,l){for(var u=new Array(arguments.length-1),d=0,p=2,o=!0;p<arguments.length;)u[d++]=arguments[p++];return new Promise(function(r,i){u[d]=function(a){if(o)if(o=!1,a)i(a);else{for(var c=new Array(arguments.length-1),h=0;h<c.length;)c[h++]=arguments[h];r.apply(null,c)}};try{s.apply(l||null,u)}catch(a){o&&(o=!1,i(a))}})}}),Yv=H(e=>{"use strict";var t=e;t.length=function(d){var p=d.length;if(!p)return 0;for(var o=0;--p%4>1&&d.charAt(p)==="=";)++o;return Math.ceil(d.length*3)/4-o};var n=new Array(64),s=new Array(123);for(l=0;l<64;)s[n[l]=l<26?l+65:l<52?l+71:l<62?l-4:l-59|43]=l++;var l;t.encode=function(d,p,o){for(var r=null,i=[],a=0,c=0,h;p<o;){var f=d[p++];switch(c){case 0:i[a++]=n[f>>2],h=(f&3)<<4,c=1;break;case 1:i[a++]=n[h|f>>4],h=(f&15)<<2,c=2;break;case 2:i[a++]=n[h|f>>6],i[a++]=n[f&63],c=0;break}a>8191&&((r||(r=[])).push(String.fromCharCode.apply(String,i)),a=0)}return c&&(i[a++]=n[h],i[a++]=61,c===1&&(i[a++]=61)),r?(a&&r.push(String.fromCharCode.apply(String,i.slice(0,a))),r.join("")):String.fromCharCode.apply(String,i.slice(0,a))};var u="invalid encoding";t.decode=function(d,p,o){for(var r=o,i=0,a,c=0;c<d.length;){var h=d.charCodeAt(c++);if(h===61&&i>1)break;if((h=s[h])===void 0)throw Error(u);switch(i){case 0:a=h,i=1;break;case 1:p[o++]=a<<2|(h&48)>>4,a=h,i=2;break;case 2:p[o++]=(a&15)<<4|(h&60)>>2,a=h,i=3;break;case 3:p[o++]=(a&3)<<6|h,i=0;break}}if(i===1)throw Error(u);return o-r},t.test=function(d){return/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(d)}}),ew=H((e,t)=>{"use strict";t.exports=n;function n(){this._listeners=Object.create(null)}n.prototype.on=function(s,l,u){return(this._listeners[s]||(this._listeners[s]=[])).push({fn:l,ctx:u||this}),this},n.prototype.off=function(s,l){if(s===void 0)this._listeners=Object.create(null);else if(l===void 0)this._listeners[s]=[];else{var u=this._listeners[s];if(!u)return this;for(var d=0;d<u.length;)u[d].fn===l?u.splice(d,1):++d}return this},n.prototype.emit=function(s){var l=this._listeners[s];if(l){for(var u=[],d=1;d<arguments.length;)u.push(arguments[d++]);for(d=0;d<l.length;)l[d].fn.apply(l[d++].ctx,u)}return this}}),tw=H((e,t)=>{"use strict";t.exports=n(n);function n(p){return typeof Float32Array<"u"?(function(){var o=new Float32Array([-0]),r=new Uint8Array(o.buffer),i=r[3]===128;function a(g,b,y){o[0]=g,b[y]=r[0],b[y+1]=r[1],b[y+2]=r[2],b[y+3]=r[3]}function c(g,b,y){o[0]=g,b[y]=r[3],b[y+1]=r[2],b[y+2]=r[1],b[y+3]=r[0]}p.writeFloatLE=i?a:c,p.writeFloatBE=i?c:a;function h(g,b){return r[0]=g[b],r[1]=g[b+1],r[2]=g[b+2],r[3]=g[b+3],o[0]}function f(g,b){return r[3]=g[b],r[2]=g[b+1],r[1]=g[b+2],r[0]=g[b+3],o[0]}p.readFloatLE=i?h:f,p.readFloatBE=i?f:h})():(function(){function o(i,a,c,h){var f=a<0?1:0;if(f&&(a=-a),a===0)i(1/a>0?0:2147483648,c,h);else if(isNaN(a))i(2143289344,c,h);else if(a>34028234663852886e22)i((f<<31|2139095040)>>>0,c,h);else if(a<11754943508222875e-54)i((f<<31|Math.round(a/1401298464324817e-60))>>>0,c,h);else{var g=Math.floor(Math.log(a)/Math.LN2),b=Math.round(a*Math.pow(2,-g)*8388608)&8388607;i((f<<31|g+127<<23|b)>>>0,c,h)}}p.writeFloatLE=o.bind(null,s),p.writeFloatBE=o.bind(null,l);function r(i,a,c){var h=i(a,c),f=(h>>31)*2+1,g=h>>>23&255,b=h&8388607;return g===255?b?NaN:f*(1/0):g===0?f*1401298464324817e-60*b:f*Math.pow(2,g-150)*(b+8388608)}p.readFloatLE=r.bind(null,u),p.readFloatBE=r.bind(null,d)})(),typeof Float64Array<"u"?(function(){var o=new Float64Array([-0]),r=new Uint8Array(o.buffer),i=r[7]===128;function a(g,b,y){o[0]=g,b[y]=r[0],b[y+1]=r[1],b[y+2]=r[2],b[y+3]=r[3],b[y+4]=r[4],b[y+5]=r[5],b[y+6]=r[6],b[y+7]=r[7]}function c(g,b,y){o[0]=g,b[y]=r[7],b[y+1]=r[6],b[y+2]=r[5],b[y+3]=r[4],b[y+4]=r[3],b[y+5]=r[2],b[y+6]=r[1],b[y+7]=r[0]}p.writeDoubleLE=i?a:c,p.writeDoubleBE=i?c:a;function h(g,b){return r[0]=g[b],r[1]=g[b+1],r[2]=g[b+2],r[3]=g[b+3],r[4]=g[b+4],r[5]=g[b+5],r[6]=g[b+6],r[7]=g[b+7],o[0]}function f(g,b){return r[7]=g[b],r[6]=g[b+1],r[5]=g[b+2],r[4]=g[b+3],r[3]=g[b+4],r[2]=g[b+5],r[1]=g[b+6],r[0]=g[b+7],o[0]}p.readDoubleLE=i?h:f,p.readDoubleBE=i?f:h})():(function(){function o(i,a,c,h,f,g){var b=h<0?1:0;if(b&&(h=-h),h===0)i(0,f,g+a),i(1/h>0?0:2147483648,f,g+c);else if(isNaN(h))i(0,f,g+a),i(2146959360,f,g+c);else if(h>17976931348623157e292)i(0,f,g+a),i((b<<31|2146435072)>>>0,f,g+c);else{var y;if(h<22250738585072014e-324)y=h/5e-324,i(y>>>0,f,g+a),i((b<<31|y/4294967296)>>>0,f,g+c);else{var m=Math.floor(Math.log(h)/Math.LN2);m===1024&&(m=1023),y=h*Math.pow(2,-m),i(y*4503599627370496>>>0,f,g+a),i((b<<31|m+1023<<20|y*1048576&1048575)>>>0,f,g+c)}}}p.writeDoubleLE=o.bind(null,s,0,4),p.writeDoubleBE=o.bind(null,l,4,0);function r(i,a,c,h,f){var g=i(h,f+a),b=i(h,f+c),y=(b>>31)*2+1,m=b>>>20&2047,v=4294967296*(b&1048575)+g;return m===2047?v?NaN:y*(1/0):m===0?y*5e-324*v:y*Math.pow(2,m-1075)*(v+4503599627370496)}p.readDoubleLE=r.bind(null,u,0,4),p.readDoubleBE=r.bind(null,d,4,0)})(),p}function s(p,o,r){o[r]=p&255,o[r+1]=p>>>8&255,o[r+2]=p>>>16&255,o[r+3]=p>>>24}function l(p,o,r){o[r]=p>>>24,o[r+1]=p>>>16&255,o[r+2]=p>>>8&255,o[r+3]=p&255}function u(p,o){return(p[o]|p[o+1]<<8|p[o+2]<<16|p[o+3]<<24)>>>0}function d(p,o){return(p[o]<<24|p[o+1]<<16|p[o+2]<<8|p[o+3])>>>0}}),rw=H((e,t)=>{"use strict";t.exports=n;function n(s){try{if(typeof Co!="function")return null;var l=Co(s);return l&&(l.length||Object.keys(l).length)?l:null}catch{return null}}}),nw=H(e=>{"use strict";var t=e,n="�";t.length=function(s){for(var l=0,u=0,d=0;d<s.length;++d)u=s.charCodeAt(d),u<128?l+=1:u<2048?l+=2:(u&64512)===55296&&(s.charCodeAt(d+1)&64512)===56320?(++d,l+=4):l+=3;return l},t.read=function(s,l,u){if(u-l<1)return"";for(var d="",p=l;p<u;){var o=s[p++];if(o<=127)d+=String.fromCharCode(o);else if(o>=192&&o<224){var r=(o&31)<<6|s[p++]&63;d+=r>=128?String.fromCharCode(r):n}else if(o>=224&&o<240){var i=(o&15)<<12|(s[p++]&63)<<6|s[p++]&63;d+=i>=2048?String.fromCharCode(i):n}else if(o>=240){var a=(o&7)<<18|(s[p++]&63)<<12|(s[p++]&63)<<6|s[p++]&63;a<65536||a>1114111?d+=n:(a-=65536,d+=String.fromCharCode(55296+(a>>10)),d+=String.fromCharCode(56320+(a&1023)))}}return d},t.write=function(s,l,u){for(var d=u,p,o,r=0;r<s.length;++r)p=s.charCodeAt(r),p<128?l[u++]=p:p<2048?(l[u++]=p>>6|192,l[u++]=p&63|128):(p&64512)===55296&&((o=s.charCodeAt(r+1))&64512)===56320?(p=65536+((p&1023)<<10)+(o&1023),++r,l[u++]=p>>18|240,l[u++]=p>>12&63|128,l[u++]=p>>6&63|128,l[u++]=p&63|128):(l[u++]=p>>12|224,l[u++]=p>>6&63|128,l[u++]=p&63|128);return u-d}}),iw=H((e,t)=>{"use strict";t.exports=n;function n(s,l,u){var d=u||8192,p=d>>>1,o=null,r=d;return function(i){if(i<1||i>p)return s(i);r+i>d&&(o=s(d),r=0);var a=l.call(o,r,r+=i);return r&7&&(r=(r|7)+1),a}}}),ow=H((e,t)=>{"use strict";t.exports=s;var n=cr();function s(p,o){this.lo=p>>>0,this.hi=o>>>0}var l=s.zero=new s(0,0);l.toNumber=function(){return 0},l.zzEncode=l.zzDecode=function(){return this},l.length=function(){return 1};var u=s.zeroHash="\0\0\0\0\0\0\0\0";s.fromNumber=function(p){if(p===0)return l;var o=p<0;o&&(p=-p);var r=p>>>0,i=(p-r)/4294967296>>>0;return o&&(i=~i>>>0,r=~r>>>0,++r>4294967295&&(r=0,++i>4294967295&&(i=0))),new s(r,i)},s.from=function(p){if(typeof p=="number")return s.fromNumber(p);if(n.isString(p))if(n.Long)p=n.Long.fromString(p);else return s.fromNumber(parseInt(p,10));return p.low||p.high?new s(p.low>>>0,p.high>>>0):l},s.prototype.toNumber=function(p){if(!p&&this.hi>>>31){var o=~this.lo+1>>>0,r=~this.hi>>>0;return o||(r=r+1>>>0),-(o+r*4294967296)}return this.lo+this.hi*4294967296},s.prototype.toLong=function(p){return n.Long?new n.Long(this.lo|0,this.hi|0,!!p):{low:this.lo|0,high:this.hi|0,unsigned:!!p}};var d=String.prototype.charCodeAt;s.fromHash=function(p){return p===u?l:new s((d.call(p,0)|d.call(p,1)<<8|d.call(p,2)<<16|d.call(p,3)<<24)>>>0,(d.call(p,4)|d.call(p,5)<<8|d.call(p,6)<<16|d.call(p,7)<<24)>>>0)},s.prototype.toHash=function(){return String.fromCharCode(this.lo&255,this.lo>>>8&255,this.lo>>>16&255,this.lo>>>24,this.hi&255,this.hi>>>8&255,this.hi>>>16&255,this.hi>>>24)},s.prototype.zzEncode=function(){var p=this.hi>>31;return this.hi=((this.hi<<1|this.lo>>>31)^p)>>>0,this.lo=(this.lo<<1^p)>>>0,this},s.prototype.zzDecode=function(){var p=-(this.lo&1);return this.lo=((this.lo>>>1|this.hi<<31)^p)>>>0,this.hi=(this.hi>>>1^p)>>>0,this},s.prototype.length=function(){var p=this.lo,o=(this.lo>>>28|this.hi<<4)>>>0,r=this.hi>>>24;return r===0?o===0?p<16384?p<128?1:2:p<2097152?3:4:o<16384?o<128?5:6:o<2097152?7:8:r<128?9:10}}),aw=H((e,t)=>{(function(n,s){function l(u){return u.default||u}typeof define=="function"&&define.amd?define([],function(){var u={};return s(u),l(u)}):typeof e=="object"?(s(e),typeof t=="object"&&(t.exports=l(e))):(function(){var u={};s(u),n.Long=l(u)})()})(typeof globalThis<"u"?globalThis:typeof self<"u"?self:e,function(n){"use strict";Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var s=null;try{s=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}function l(_,O,N){this.low=_|0,this.high=O|0,this.unsigned=!!N}l.prototype.__isLong__,Object.defineProperty(l.prototype,"__isLong__",{value:!0});function u(_){return(_&&_.__isLong__)===!0}function d(_){var O=Math.clz32(_&-_);return _?31-O:O}l.isLong=u;var p={},o={};function r(_,O){var N,L,M;return O?(_>>>=0,(M=0<=_&&_<256)&&(L=o[_],L)?L:(N=a(_,0,!0),M&&(o[_]=N),N)):(_|=0,(M=-128<=_&&_<128)&&(L=p[_],L)?L:(N=a(_,_<0?-1:0,!1),M&&(p[_]=N),N))}l.fromInt=r;function i(_,O){if(isNaN(_))return O?$:x;if(O){if(_<0)return $;if(_>=m)return X}else{if(_<=-v)return j;if(_+1>=v)return R}return _<0?i(-_,O).neg():a(_%y|0,_/y|0,O)}l.fromNumber=i;function a(_,O,N){return new l(_,O,N)}l.fromBits=a;var c=Math.pow;function h(_,O,N){if(_.length===0)throw Error("empty string");if(typeof O=="number"?(N=O,O=!1):O=!!O,_==="NaN"||_==="Infinity"||_==="+Infinity"||_==="-Infinity")return O?$:x;if(N=N||10,N<2||36<N)throw RangeError("radix");var L;if((L=_.indexOf("-"))>0)throw Error("interior hyphen");if(L===0)return h(_.substring(1),O,N).neg();for(var M=i(c(N,8)),G=x,k=0;k<_.length;k+=8){var U=Math.min(8,_.length-k),B=parseInt(_.substring(k,k+U),N);if(U<8){var C=i(c(N,U));G=G.mul(C).add(i(B))}else G=G.mul(M),G=G.add(i(B))}return G.unsigned=O,G}l.fromString=h;function f(_,O){return typeof _=="number"?i(_,O):typeof _=="string"?h(_,O):a(_.low,_.high,typeof O=="boolean"?O:_.unsigned)}l.fromValue=f;var g=65536,b=1<<24,y=g*g,m=y*y,v=m/2,w=r(b),x=r(0);l.ZERO=x;var $=r(0,!0);l.UZERO=$;var T=r(1);l.ONE=T;var P=r(1,!0);l.UONE=P;var D=r(-1);l.NEG_ONE=D;var R=a(-1,2147483647,!1);l.MAX_VALUE=R;var X=a(-1,-1,!0);l.MAX_UNSIGNED_VALUE=X;var j=a(0,-2147483648,!1);l.MIN_VALUE=j;var S=l.prototype;S.toInt=function(){return this.unsigned?this.low>>>0:this.low},S.toNumber=function(){return this.unsigned?(this.high>>>0)*y+(this.low>>>0):this.high*y+(this.low>>>0)},S.toString=function(_){if(_=_||10,_<2||36<_)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(j)){var O=i(_),N=this.div(O),L=N.mul(O).sub(this);return N.toString(_)+L.toInt().toString(_)}else return"-"+this.neg().toString(_);for(var M=i(c(_,6),this.unsigned),G=this,k="";;){var U=G.div(M),B=G.sub(U.mul(M)).toInt()>>>0,C=B.toString(_);if(G=U,G.isZero())return C+k;for(;C.length<6;)C="0"+C;k=""+C+k}},S.getHighBits=function(){return this.high},S.getHighBitsUnsigned=function(){return this.high>>>0},S.getLowBits=function(){return this.low},S.getLowBitsUnsigned=function(){return this.low>>>0},S.getNumBitsAbs=function(){if(this.isNegative())return this.eq(j)?64:this.neg().getNumBitsAbs();for(var _=this.high!=0?this.high:this.low,O=31;O>0&&(_&1<<O)==0;O--);return this.high!=0?O+33:O+1},S.isSafeInteger=function(){var _=this.high>>21;return _?this.unsigned?!1:_===-1&&!(this.low===0&&this.high===-2097152):!0},S.isZero=function(){return this.high===0&&this.low===0},S.eqz=S.isZero,S.isNegative=function(){return!this.unsigned&&this.high<0},S.isPositive=function(){return this.unsigned||this.high>=0},S.isOdd=function(){return(this.low&1)===1},S.isEven=function(){return(this.low&1)===0},S.equals=function(_){return u(_)||(_=f(_)),this.unsigned!==_.unsigned&&this.high>>>31===1&&_.high>>>31===1?!1:this.high===_.high&&this.low===_.low},S.eq=S.equals,S.notEquals=function(_){return!this.eq(_)},S.neq=S.notEquals,S.ne=S.notEquals,S.lessThan=function(_){return this.comp(_)<0},S.lt=S.lessThan,S.lessThanOrEqual=function(_){return this.comp(_)<=0},S.lte=S.lessThanOrEqual,S.le=S.lessThanOrEqual,S.greaterThan=function(_){return this.comp(_)>0},S.gt=S.greaterThan,S.greaterThanOrEqual=function(_){return this.comp(_)>=0},S.gte=S.greaterThanOrEqual,S.ge=S.greaterThanOrEqual,S.compare=function(_){if(u(_)||(_=f(_)),this.eq(_))return 0;var O=this.isNegative(),N=_.isNegative();return O&&!N?-1:!O&&N?1:this.unsigned?_.high>>>0>this.high>>>0||_.high===this.high&&_.low>>>0>this.low>>>0?-1:1:this.sub(_).isNegative()?-1:1},S.comp=S.compare,S.negate=function(){return!this.unsigned&&this.eq(j)?j:this.not().add(T)},S.neg=S.negate,S.add=function(_){u(_)||(_=f(_));var O=this.high>>>16,N=this.high&65535,L=this.low>>>16,M=this.low&65535,G=_.high>>>16,k=_.high&65535,U=_.low>>>16,B=_.low&65535,C=0,ge=0,de=0,oe=0;return oe+=M+B,de+=oe>>>16,oe&=65535,de+=L+U,ge+=de>>>16,de&=65535,ge+=N+k,C+=ge>>>16,ge&=65535,C+=O+G,C&=65535,a(de<<16|oe,C<<16|ge,this.unsigned)},S.subtract=function(_){return u(_)||(_=f(_)),this.add(_.neg())},S.sub=S.subtract,S.multiply=function(_){if(this.isZero())return this;if(u(_)||(_=f(_)),s){var O=s.mul(this.low,this.high,_.low,_.high);return a(O,s.get_high(),this.unsigned)}if(_.isZero())return this.unsigned?$:x;if(this.eq(j))return _.isOdd()?j:x;if(_.eq(j))return this.isOdd()?j:x;if(this.isNegative())return _.isNegative()?this.neg().mul(_.neg()):this.neg().mul(_).neg();if(_.isNegative())return this.mul(_.neg()).neg();if(this.lt(w)&&_.lt(w))return i(this.toNumber()*_.toNumber(),this.unsigned);var N=this.high>>>16,L=this.high&65535,M=this.low>>>16,G=this.low&65535,k=_.high>>>16,U=_.high&65535,B=_.low>>>16,C=_.low&65535,ge=0,de=0,oe=0,Oe=0;return Oe+=G*C,oe+=Oe>>>16,Oe&=65535,oe+=M*C,de+=oe>>>16,oe&=65535,oe+=G*B,de+=oe>>>16,oe&=65535,de+=L*C,ge+=de>>>16,de&=65535,de+=M*B,ge+=de>>>16,de&=65535,de+=G*U,ge+=de>>>16,de&=65535,ge+=N*C+L*B+M*U+G*k,ge&=65535,a(oe<<16|Oe,ge<<16|de,this.unsigned)},S.mul=S.multiply,S.divide=function(_){if(u(_)||(_=f(_)),_.isZero())throw Error("division by zero");if(s){if(!this.unsigned&&this.high===-2147483648&&_.low===-1&&_.high===-1)return this;var O=(this.unsigned?s.div_u:s.div_s)(this.low,this.high,_.low,_.high);return a(O,s.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?$:x;var N,L,M;if(this.unsigned){if(_.unsigned||(_=_.toUnsigned()),_.gt(this))return $;if(_.gt(this.shru(1)))return P;M=$}else{if(this.eq(j)){if(_.eq(T)||_.eq(D))return j;if(_.eq(j))return T;var G=this.shr(1);return N=G.div(_).shl(1),N.eq(x)?_.isNegative()?T:D:(L=this.sub(_.mul(N)),M=N.add(L.div(_)),M)}else if(_.eq(j))return this.unsigned?$:x;if(this.isNegative())return _.isNegative()?this.neg().div(_.neg()):this.neg().div(_).neg();if(_.isNegative())return this.div(_.neg()).neg();M=x}for(L=this;L.gte(_);){N=Math.max(1,Math.floor(L.toNumber()/_.toNumber()));for(var k=Math.ceil(Math.log(N)/Math.LN2),U=k<=48?1:c(2,k-48),B=i(N),C=B.mul(_);C.isNegative()||C.gt(L);)N-=U,B=i(N,this.unsigned),C=B.mul(_);B.isZero()&&(B=T),M=M.add(B),L=L.sub(C)}return M},S.div=S.divide,S.modulo=function(_){if(u(_)||(_=f(_)),s){var O=(this.unsigned?s.rem_u:s.rem_s)(this.low,this.high,_.low,_.high);return a(O,s.get_high(),this.unsigned)}return this.sub(this.div(_).mul(_))},S.mod=S.modulo,S.rem=S.modulo,S.not=function(){return a(~this.low,~this.high,this.unsigned)},S.countLeadingZeros=function(){return this.high?Math.clz32(this.high):Math.clz32(this.low)+32},S.clz=S.countLeadingZeros,S.countTrailingZeros=function(){return this.low?d(this.low):d(this.high)+32},S.ctz=S.countTrailingZeros,S.and=function(_){return u(_)||(_=f(_)),a(this.low&_.low,this.high&_.high,this.unsigned)},S.or=function(_){return u(_)||(_=f(_)),a(this.low|_.low,this.high|_.high,this.unsigned)},S.xor=function(_){return u(_)||(_=f(_)),a(this.low^_.low,this.high^_.high,this.unsigned)},S.shiftLeft=function(_){return u(_)&&(_=_.toInt()),(_&=63)===0?this:_<32?a(this.low<<_,this.high<<_|this.low>>>32-_,this.unsigned):a(0,this.low<<_-32,this.unsigned)},S.shl=S.shiftLeft,S.shiftRight=function(_){return u(_)&&(_=_.toInt()),(_&=63)===0?this:_<32?a(this.low>>>_|this.high<<32-_,this.high>>_,this.unsigned):a(this.high>>_-32,this.high>=0?0:-1,this.unsigned)},S.shr=S.shiftRight,S.shiftRightUnsigned=function(_){return u(_)&&(_=_.toInt()),(_&=63)===0?this:_<32?a(this.low>>>_|this.high<<32-_,this.high>>>_,this.unsigned):_===32?a(this.high,0,this.unsigned):a(this.high>>>_-32,0,this.unsigned)},S.shru=S.shiftRightUnsigned,S.shr_u=S.shiftRightUnsigned,S.rotateLeft=function(_){var O;return u(_)&&(_=_.toInt()),(_&=63)===0?this:_===32?a(this.high,this.low,this.unsigned):_<32?(O=32-_,a(this.low<<_|this.high>>>O,this.high<<_|this.low>>>O,this.unsigned)):(_-=32,O=32-_,a(this.high<<_|this.low>>>O,this.low<<_|this.high>>>O,this.unsigned))},S.rotl=S.rotateLeft,S.rotateRight=function(_){var O;return u(_)&&(_=_.toInt()),(_&=63)===0?this:_===32?a(this.high,this.low,this.unsigned):_<32?(O=32-_,a(this.high<<O|this.low>>>_,this.low<<O|this.high>>>_,this.unsigned)):(_-=32,O=32-_,a(this.low<<O|this.high>>>_,this.high<<O|this.low>>>_,this.unsigned))},S.rotr=S.rotateRight,S.toSigned=function(){return this.unsigned?a(this.low,this.high,!1):this},S.toUnsigned=function(){return this.unsigned?this:a(this.low,this.high,!0)},S.toBytes=function(_){return _?this.toBytesLE():this.toBytesBE()},S.toBytesLE=function(){var _=this.high,O=this.low;return[O&255,O>>>8&255,O>>>16&255,O>>>24,_&255,_>>>8&255,_>>>16&255,_>>>24]},S.toBytesBE=function(){var _=this.high,O=this.low;return[_>>>24,_>>>16&255,_>>>8&255,_&255,O>>>24,O>>>16&255,O>>>8&255,O&255]},l.fromBytes=function(_,O,N){return N?l.fromBytesLE(_,O):l.fromBytesBE(_,O)},l.fromBytesLE=function(_,O){return new l(_[0]|_[1]<<8|_[2]<<16|_[3]<<24,_[4]|_[5]<<8|_[6]<<16|_[7]<<24,O)},l.fromBytesBE=function(_,O){return new l(_[4]<<24|_[5]<<16|_[6]<<8|_[7],_[0]<<24|_[1]<<16|_[2]<<8|_[3],O)},typeof BigInt=="function"&&(l.fromBigInt=function(_,O){var N=Number(BigInt.asIntN(32,_)),L=Number(BigInt.asIntN(32,_>>BigInt(32)));return a(N,L,O)},l.fromValue=function(_,O){return typeof _=="bigint"?l.fromBigInt(_,O):f(_,O)},S.toBigInt=function(){var _=BigInt(this.low>>>0),O=BigInt(this.unsigned?this.high>>>0:this.high);return O<<BigInt(32)|_});var ne=n.default=l})}),cr=H(e=>{"use strict";var t=e;t.asPromise=Qv(),t.base64=Yv(),t.EventEmitter=ew(),t.float=tw(),t.inquire=rw(),t.utf8=nw(),t.pool=iw(),t.LongBits=ow();function n(u){return u==="__proto__"||u==="prototype"||u==="constructor"}t.isUnsafeProperty=n,t.isNode=!!(typeof global<"u"&&global&&global.process&&global.process.versions&&global.process.versions.node),t.global=t.isNode&&global||typeof window<"u"&&window||typeof self<"u"&&self||e,t.emptyArray=Object.freeze?Object.freeze([]):[],t.emptyObject=Object.freeze?Object.freeze({}):{},t.isInteger=Number.isInteger||function(u){return typeof u=="number"&&isFinite(u)&&Math.floor(u)===u},t.isString=function(u){return typeof u=="string"||u instanceof String},t.isObject=function(u){return u&&typeof u=="object"},t.isset=t.isSet=function(u,d){var p=u[d];return p!=null&&Object.hasOwnProperty.call(u,d)?typeof p!="object"||(Array.isArray(p)?p.length:Object.keys(p).length)>0:!1},t.Buffer=(function(){try{var u=t.global.Buffer;return u.prototype.utf8Write?u:null}catch{return null}})(),t._Buffer_from=null,t._Buffer_allocUnsafe=null,t.newBuffer=function(u){return typeof u=="number"?t.Buffer?t._Buffer_allocUnsafe(u):new t.Array(u):t.Buffer?t._Buffer_from(u):typeof Uint8Array>"u"?u:new Uint8Array(u)},t.Array=typeof Uint8Array<"u"?Uint8Array:Array,t.Long=t.global.dcodeIO&&t.global.dcodeIO.Long||t.global.Long||(function(){try{var u=aw();return u&&u.isLong?u:null}catch{return null}})(),t.key2Re=/^true|false|0|1$/,t.key32Re=/^-?(?:0|[1-9][0-9]*)$/,t.key64Re=/^(?:[\\x00-\\xff]{8}|-?(?:0|[1-9][0-9]*))$/,t.longToHash=function(u){return u?t.LongBits.from(u).toHash():t.LongBits.zeroHash},t.longFromHash=function(u,d){var p=t.LongBits.fromHash(u);return t.Long?t.Long.fromBits(p.lo,p.hi,d):p.toNumber(!!d)};function s(u){var d=typeof arguments[arguments.length-1]=="boolean",p=d?arguments.length-1:arguments.length;d=d&&arguments[arguments.length-1];for(var o=1;o<p;++o){var r=arguments[o];if(r)for(var i=Object.keys(r),a=0;a<i.length;++a)!n(i[a])&&(u[i[a]]===void 0||!d)&&(u[i[a]]=r[i[a]])}return u}t.merge=s,t.nestingLimit=32,t.recursionLimit=100,t.makeProp=function(u,d){Object.defineProperty(u,d,{enumerable:!0,configurable:!0,writable:!0})},t.lcFirst=function(u){return u.charAt(0).toLowerCase()+u.substring(1)};function l(u){function d(p,o){if(!(this instanceof d))return new d(p,o);Object.defineProperty(this,"message",{get:function(){return p}}),Error.captureStackTrace?Error.captureStackTrace(this,d):Object.defineProperty(this,"stack",{value:new Error().stack||""}),o&&s(this,o)}return d.prototype=Object.create(Error.prototype,{constructor:{value:d,writable:!0,enumerable:!1,configurable:!0},name:{get:function(){return u},set:void 0,enumerable:!1,configurable:!0},toString:{value:function(){return this.name+": "+this.message},writable:!0,enumerable:!1,configurable:!0}}),d}t.newError=l,t.ProtocolError=l("ProtocolError"),t.oneOfGetter=function(u){for(var d={},p=0;p<u.length;++p)d[u[p]]=1;return function(){for(var o=Object.keys(this),r=o.length-1;r>-1;--r)if(d[o[r]]===1&&this[o[r]]!==void 0&&this[o[r]]!==null)return o[r]}},t.oneOfSetter=function(u){return function(d){for(var p=0;p<u.length;++p)u[p]!==d&&delete this[u[p]]}},t.toJSONOptions={longs:String,enums:String,bytes:String,json:!0},t._configure=function(){var u=t.Buffer;if(!u){t._Buffer_from=t._Buffer_allocUnsafe=null;return}t._Buffer_from=u.from!==Uint8Array.from&&u.from||function(d,p){return new u(d,p)},t._Buffer_allocUnsafe=u.allocUnsafe||function(d){return new u(d)}}}),jf=H((e,t)=>{"use strict";t.exports=i;var n=cr(),s,l=n.LongBits,u=n.base64,d=n.utf8;function p(m,v,w){this.fn=m,this.len=v,this.next=void 0,this.val=w}function o(){}function r(m){this.head=m.head,this.tail=m.tail,this.len=m.len,this.next=m.states}function i(){this.len=0,this.head=new p(o,0,0),this.tail=this.head,this.states=null}var a=function(){return n.Buffer?function(){return(i.create=function(){return new s})()}:function(){return new i}};i.create=a(),i.alloc=function(m){return new n.Array(m)},n.Array!==Array&&(i.alloc=n.pool(i.alloc,n.Array.prototype.subarray)),i.prototype._push=function(m,v,w){return this.tail=this.tail.next=new p(m,v,w),this.len+=v,this};function c(m,v,w){v[w]=m&255}function h(m,v,w){for(;m>127;)v[w++]=m&127|128,m>>>=7;v[w]=m}function f(m,v){this.len=m,this.next=void 0,this.val=v}f.prototype=Object.create(p.prototype),f.prototype.fn=h,i.prototype.uint32=function(m){return this.len+=(this.tail=this.tail.next=new f((m=m>>>0)<128?1:m<16384?2:m<2097152?3:m<268435456?4:5,m)).len,this},i.prototype.int32=function(m){return(m|=0)<0?this._push(g,10,l.fromNumber(m)):this.uint32(m)},i.prototype.sint32=function(m){return this.uint32((m<<1^m>>31)>>>0)};function g(m,v,w){for(var x=m.lo,$=m.hi;$;)v[w++]=x&127|128,x=(x>>>7|$<<25)>>>0,$>>>=7;for(;x>127;)v[w++]=x&127|128,x=x>>>7;v[w++]=x}i.prototype.uint64=function(m){var v=l.from(m);return this._push(g,v.length(),v)},i.prototype.int64=i.prototype.uint64,i.prototype.sint64=function(m){var v=l.from(m).zzEncode();return this._push(g,v.length(),v)},i.prototype.bool=function(m){return this._push(c,1,m?1:0)};function b(m,v,w){v[w]=m&255,v[w+1]=m>>>8&255,v[w+2]=m>>>16&255,v[w+3]=m>>>24}i.prototype.fixed32=function(m){return this._push(b,4,m>>>0)},i.prototype.sfixed32=i.prototype.fixed32,i.prototype.fixed64=function(m){var v=l.from(m);return this._push(b,4,v.lo)._push(b,4,v.hi)},i.prototype.sfixed64=i.prototype.fixed64,i.prototype.float=function(m){return this._push(n.float.writeFloatLE,4,m)},i.prototype.double=function(m){return this._push(n.float.writeDoubleLE,8,m)};var y=n.Array.prototype.set?function(m,v,w){v.set(m,w)}:function(m,v,w){for(var x=0;x<m.length;++x)v[w+x]=m[x]};i.prototype.bytes=function(m){var v=m.length>>>0;if(!v)return this._push(c,1,0);if(n.isString(m)){var w=i.alloc(v=u.length(m));u.decode(m,w,0),m=w}return this.uint32(v)._push(y,v,m)},i.prototype.string=function(m){var v=d.length(m);return v?this.uint32(v)._push(d.write,v,m):this._push(c,1,0)},i.prototype.fork=function(){return this.states=new r(this),this.head=this.tail=new p(o,0,0),this.len=0,this},i.prototype.reset=function(){return this.states?(this.head=this.states.head,this.tail=this.states.tail,this.len=this.states.len,this.states=this.states.next):(this.head=this.tail=new p(o,0,0),this.len=0),this},i.prototype.ldelim=function(){var m=this.head,v=this.tail,w=this.len;return this.reset().uint32(w),w&&(this.tail.next=m.next,this.tail=v,this.len+=w),this},i.prototype.finish=function(){for(var m=this.head.next,v=this.constructor.alloc(this.len),w=0;m;)m.fn(m.val,v,w),w+=m.len,m=m.next;return v},i._configure=function(m){s=m,i.create=a(),s._configure()}}),sw=H((e,t)=>{"use strict";t.exports=l;var n=jf();(l.prototype=Object.create(n.prototype)).constructor=l;var s=cr();function l(){n.call(this)}l._configure=function(){l.alloc=s._Buffer_allocUnsafe,l.writeBytesBuffer=s.Buffer&&s.Buffer.prototype instanceof Uint8Array&&s.Buffer.prototype.set.name==="set"?function(d,p,o){p.set(d,o)}:function(d,p,o){if(d.copy)d.copy(p,o,0,d.length);else for(var r=0;r<d.length;)p[o++]=d[r++]}},l.prototype.bytes=function(d){s.isString(d)&&(d=s._Buffer_from(d,"base64"));var p=d.length>>>0;return this.uint32(p),p&&this._push(l.writeBytesBuffer,p,d),this};function u(d,p,o){d.length<40?s.utf8.write(d,p,o):p.utf8Write?p.utf8Write(d,o):p.write(d,o)}l.prototype.string=function(d){var p=s.Buffer.byteLength(d);return this.uint32(p),p&&this._push(u,p,d),this},l._configure()}),Mf=H((e,t)=>{"use strict";t.exports=p;var n=cr(),s,l=n.LongBits,u=n.utf8;function d(h,f){return RangeError("index out of range: "+h.pos+" + "+(f||1)+" > "+h.len)}function p(h){this.buf=h,this.pos=0,this.len=h.length}var o=typeof Uint8Array<"u"?function(h){if(h instanceof Uint8Array||Array.isArray(h))return new p(h);throw Error("illegal buffer")}:function(h){if(Array.isArray(h))return new p(h);throw Error("illegal buffer")},r=function(){return n.Buffer?function(h){return(p.create=function(f){return n.Buffer.isBuffer(f)?new s(f):o(f)})(h)}:o};p.create=r(),p.prototype._slice=n.Array.prototype.subarray||n.Array.prototype.slice,p.prototype.uint32=(function(){var h=4294967295;return function(){if(h=(this.buf[this.pos]&127)>>>0,this.buf[this.pos++]<128||(h=(h|(this.buf[this.pos]&127)<<7)>>>0,this.buf[this.pos++]<128)||(h=(h|(this.buf[this.pos]&127)<<14)>>>0,this.buf[this.pos++]<128)||(h=(h|(this.buf[this.pos]&127)<<21)>>>0,this.buf[this.pos++]<128)||(h=(h|(this.buf[this.pos]&15)<<28)>>>0,this.buf[this.pos++]<128))return h;if((this.pos+=5)>this.len)throw this.pos=this.len,d(this,10);return h}})(),p.prototype.int32=function(){return this.uint32()|0},p.prototype.sint32=function(){var h=this.uint32();return h>>>1^-(h&1)|0};function i(){var h=new l(0,0),f=0;if(this.len-this.pos>4){for(;f<4;++f)if(h.lo=(h.lo|(this.buf[this.pos]&127)<<f*7)>>>0,this.buf[this.pos++]<128)return h;if(h.lo=(h.lo|(this.buf[this.pos]&127)<<28)>>>0,h.hi=(h.hi|(this.buf[this.pos]&127)>>4)>>>0,this.buf[this.pos++]<128)return h;f=0}else{for(;f<3;++f){if(this.pos>=this.len)throw d(this);if(h.lo=(h.lo|(this.buf[this.pos]&127)<<f*7)>>>0,this.buf[this.pos++]<128)return h}return h.lo=(h.lo|(this.buf[this.pos++]&127)<<f*7)>>>0,h}if(this.len-this.pos>4){for(;f<5;++f)if(h.hi=(h.hi|(this.buf[this.pos]&127)<<f*7+3)>>>0,this.buf[this.pos++]<128)return h}else for(;f<5;++f){if(this.pos>=this.len)throw d(this);if(h.hi=(h.hi|(this.buf[this.pos]&127)<<f*7+3)>>>0,this.buf[this.pos++]<128)return h}throw Error("invalid varint encoding")}p.prototype.bool=function(){return this.uint32()!==0};function a(h,f){return(h[f-4]|h[f-3]<<8|h[f-2]<<16|h[f-1]<<24)>>>0}p.prototype.fixed32=function(){if(this.pos+4>this.len)throw d(this,4);return a(this.buf,this.pos+=4)},p.prototype.sfixed32=function(){if(this.pos+4>this.len)throw d(this,4);return a(this.buf,this.pos+=4)|0};function c(){if(this.pos+8>this.len)throw d(this,8);return new l(a(this.buf,this.pos+=4),a(this.buf,this.pos+=4))}p.prototype.float=function(){if(this.pos+4>this.len)throw d(this,4);var h=n.float.readFloatLE(this.buf,this.pos);return this.pos+=4,h},p.prototype.double=function(){if(this.pos+8>this.len)throw d(this,4);var h=n.float.readDoubleLE(this.buf,this.pos);return this.pos+=8,h},p.prototype.bytes=function(){var h=this.uint32(),f=this.pos,g=this.pos+h;if(g>this.len)throw d(this,h);if(this.pos+=h,Array.isArray(this.buf))return this.buf.slice(f,g);if(f===g){var b=n.Buffer;return b?b.alloc(0):new this.buf.constructor(0)}return this._slice.call(this.buf,f,g)},p.prototype.string=function(){var h=this.bytes();return u.read(h,0,h.length)},p.prototype.skip=function(h){if(typeof h=="number"){if(this.pos+h>this.len)throw d(this,h);this.pos+=h}else do if(this.pos>=this.len)throw d(this);while(this.buf[this.pos++]&128);return this},p.recursionLimit=n.recursionLimit,p.prototype.skipType=function(h,f){if(f===void 0&&(f=0),f>p.recursionLimit)throw Error("maximum nesting depth exceeded");switch(h){case 0:this.skip();break;case 1:this.skip(8);break;case 2:this.skip(this.uint32());break;case 3:for(;(h=this.uint32()&7)!==4;)this.skipType(h,f+1);break;case 5:this.skip(4);break;default:throw Error("invalid wire type "+h+" at offset "+this.pos)}return this},p._configure=function(h){s=h,p.create=r(),s._configure();var f=n.Long?"toLong":"toNumber";n.merge(p.prototype,{int64:function(){return i.call(this)[f](!1)},uint64:function(){return i.call(this)[f](!0)},sint64:function(){return i.call(this).zzDecode()[f](!1)},fixed64:function(){return c.call(this)[f](!0)},sfixed64:function(){return c.call(this)[f](!1)}})}}),uw=H((e,t)=>{"use strict";t.exports=l;var n=Mf();(l.prototype=Object.create(n.prototype)).constructor=l;var s=cr();function l(u){n.call(this,u)}l._configure=function(){s.Buffer&&(l.prototype._slice=s.Buffer.prototype.slice)},l.prototype.string=function(){var u=this.uint32();return this.buf.utf8Slice?this.buf.utf8Slice(this.pos,this.pos=Math.min(this.pos+u,this.len)):this.buf.toString("utf-8",this.pos,this.pos=Math.min(this.pos+u,this.len))},l._configure()}),lw=H((e,t)=>{"use strict";t.exports=s;var n=cr();(s.prototype=Object.create(n.EventEmitter.prototype)).constructor=s;function s(l,u,d){if(typeof l!="function")throw TypeError("rpcImpl must be a function");n.EventEmitter.call(this),this.rpcImpl=l,this.requestDelimited=!!u,this.responseDelimited=!!d}s.prototype.rpcCall=function l(u,d,p,o,r){if(!o)throw TypeError("request must be specified");var i=this;if(!r)return n.asPromise(l,i,u,d,p,o);if(!i.rpcImpl){setTimeout(function(){r(Error("already ended"))},0);return}try{return i.rpcImpl(u,d[i.requestDelimited?"encodeDelimited":"encode"](o).finish(),function(a,c){if(a)return i.emit("error",a,u),r(a);if(c===null){i.end(!0);return}if(!(c instanceof p))try{c=p[i.responseDelimited?"decodeDelimited":"decode"](c)}catch(h){return i.emit("error",h,u),r(h)}return i.emit("data",c,u),r(null,c)})}catch(a){i.emit("error",a,u),setTimeout(function(){r(a)},0);return}},s.prototype.end=function(l){return this.rpcImpl&&(l||this.rpcImpl(null,null,null),this.rpcImpl=null,this.emit("end").off()),this}}),dw=H(e=>{"use strict";var t=e;t.Service=lw()}),pw=H((e,t)=>{"use strict";t.exports=Object.create(null)}),cw=H(e=>{"use strict";var t=e;t.build="minimal",t.Writer=jf(),t.BufferWriter=sw(),t.Reader=Mf(),t.BufferReader=uw(),t.util=cr(),t.rpc=dw(),t.roots=pw(),t.configure=n;function n(){t.util._configure(),t.Writer._configure(t.BufferWriter),t.Reader._configure(t.BufferReader)}n()}),hw=H((e,t)=>{"use strict";t.exports=cw()}),hn=H((e,t)=>{"use strict";var n=hw(),s=n.Reader,l=n.Writer,u=n.util,d=n.roots.default||(n.roots.default={});d.onnx=(function(){var p={};return p.Version=(function(){var o={},r=Object.create(o);return r[o[0]="_START_VERSION"]=0,r[o[1]="IR_VERSION_2017_10_10"]=1,r[o[2]="IR_VERSION_2017_10_30"]=2,r[o[3]="IR_VERSION_2017_11_3"]=3,r[o[4]="IR_VERSION_2019_1_22"]=4,r[o[5]="IR_VERSION_2019_3_18"]=5,r[o[6]="IR_VERSION_2019_9_19"]=6,r[o[7]="IR_VERSION_2020_5_8"]=7,r[o[8]="IR_VERSION_2021_7_30"]=8,r[o[9]="IR_VERSION"]=9,r})(),p.AttributeProto=(function(){function o(r){if(this.floats=[],this.ints=[],this.strings=[],this.tensors=[],this.graphs=[],this.sparseTensors=[],this.typeProtos=[],r)for(var i=Object.keys(r),a=0;a<i.length;++a)r[i[a]]!=null&&(this[i[a]]=r[i[a]])}return o.prototype.name="",o.prototype.refAttrName="",o.prototype.docString="",o.prototype.type=0,o.prototype.f=0,o.prototype.i=u.Long?u.Long.fromBits(0,0,!1):0,o.prototype.s=u.newBuffer([]),o.prototype.t=null,o.prototype.g=null,o.prototype.sparseTensor=null,o.prototype.tp=null,o.prototype.floats=u.emptyArray,o.prototype.ints=u.emptyArray,o.prototype.strings=u.emptyArray,o.prototype.tensors=u.emptyArray,o.prototype.graphs=u.emptyArray,o.prototype.sparseTensors=u.emptyArray,o.prototype.typeProtos=u.emptyArray,o.create=function(r){return new o(r)},o.encode=function(r,i){if(i||(i=l.create()),r.name!=null&&Object.hasOwnProperty.call(r,"name")&&i.uint32(10).string(r.name),r.f!=null&&Object.hasOwnProperty.call(r,"f")&&i.uint32(21).float(r.f),r.i!=null&&Object.hasOwnProperty.call(r,"i")&&i.uint32(24).int64(r.i),r.s!=null&&Object.hasOwnProperty.call(r,"s")&&i.uint32(34).bytes(r.s),r.t!=null&&Object.hasOwnProperty.call(r,"t")&&d.onnx.TensorProto.encode(r.t,i.uint32(42).fork()).ldelim(),r.g!=null&&Object.hasOwnProperty.call(r,"g")&&d.onnx.GraphProto.encode(r.g,i.uint32(50).fork()).ldelim(),r.floats!=null&&r.floats.length){i.uint32(58).fork();for(var a=0;a<r.floats.length;++a)i.float(r.floats[a]);i.ldelim()}if(r.ints!=null&&r.ints.length){i.uint32(66).fork();for(var a=0;a<r.ints.length;++a)i.int64(r.ints[a]);i.ldelim()}if(r.strings!=null&&r.strings.length)for(var a=0;a<r.strings.length;++a)i.uint32(74).bytes(r.strings[a]);if(r.tensors!=null&&r.tensors.length)for(var a=0;a<r.tensors.length;++a)d.onnx.TensorProto.encode(r.tensors[a],i.uint32(82).fork()).ldelim();if(r.graphs!=null&&r.graphs.length)for(var a=0;a<r.graphs.length;++a)d.onnx.GraphProto.encode(r.graphs[a],i.uint32(90).fork()).ldelim();if(r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(106).string(r.docString),r.tp!=null&&Object.hasOwnProperty.call(r,"tp")&&d.onnx.TypeProto.encode(r.tp,i.uint32(114).fork()).ldelim(),r.typeProtos!=null&&r.typeProtos.length)for(var a=0;a<r.typeProtos.length;++a)d.onnx.TypeProto.encode(r.typeProtos[a],i.uint32(122).fork()).ldelim();if(r.type!=null&&Object.hasOwnProperty.call(r,"type")&&i.uint32(160).int32(r.type),r.refAttrName!=null&&Object.hasOwnProperty.call(r,"refAttrName")&&i.uint32(170).string(r.refAttrName),r.sparseTensor!=null&&Object.hasOwnProperty.call(r,"sparseTensor")&&d.onnx.SparseTensorProto.encode(r.sparseTensor,i.uint32(178).fork()).ldelim(),r.sparseTensors!=null&&r.sparseTensors.length)for(var a=0;a<r.sparseTensors.length;++a)d.onnx.SparseTensorProto.encode(r.sparseTensors[a],i.uint32(186).fork()).ldelim();return i},o.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},o.decode=function(r,i){r instanceof s||(r=s.create(r));for(var a=i===void 0?r.len:r.pos+i,c=new d.onnx.AttributeProto;r.pos<a;){var h=r.uint32();switch(h>>>3){case 1:{c.name=r.string();break}case 21:{c.refAttrName=r.string();break}case 13:{c.docString=r.string();break}case 20:{c.type=r.int32();break}case 2:{c.f=r.float();break}case 3:{c.i=r.int64();break}case 4:{c.s=r.bytes();break}case 5:{c.t=d.onnx.TensorProto.decode(r,r.uint32());break}case 6:{c.g=d.onnx.GraphProto.decode(r,r.uint32());break}case 22:{c.sparseTensor=d.onnx.SparseTensorProto.decode(r,r.uint32());break}case 14:{c.tp=d.onnx.TypeProto.decode(r,r.uint32());break}case 7:{if(c.floats&&c.floats.length||(c.floats=[]),(h&7)===2)for(var f=r.uint32()+r.pos;r.pos<f;)c.floats.push(r.float());else c.floats.push(r.float());break}case 8:{if(c.ints&&c.ints.length||(c.ints=[]),(h&7)===2)for(var f=r.uint32()+r.pos;r.pos<f;)c.ints.push(r.int64());else c.ints.push(r.int64());break}case 9:{c.strings&&c.strings.length||(c.strings=[]),c.strings.push(r.bytes());break}case 10:{c.tensors&&c.tensors.length||(c.tensors=[]),c.tensors.push(d.onnx.TensorProto.decode(r,r.uint32()));break}case 11:{c.graphs&&c.graphs.length||(c.graphs=[]),c.graphs.push(d.onnx.GraphProto.decode(r,r.uint32()));break}case 23:{c.sparseTensors&&c.sparseTensors.length||(c.sparseTensors=[]),c.sparseTensors.push(d.onnx.SparseTensorProto.decode(r,r.uint32()));break}case 15:{c.typeProtos&&c.typeProtos.length||(c.typeProtos=[]),c.typeProtos.push(d.onnx.TypeProto.decode(r,r.uint32()));break}default:r.skipType(h&7);break}}return c},o.decodeDelimited=function(r){return r instanceof s||(r=new s(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.name!=null&&r.hasOwnProperty("name")&&!u.isString(r.name))return"name: string expected";if(r.refAttrName!=null&&r.hasOwnProperty("refAttrName")&&!u.isString(r.refAttrName))return"refAttrName: string expected";if(r.docString!=null&&r.hasOwnProperty("docString")&&!u.isString(r.docString))return"docString: string expected";if(r.type!=null&&r.hasOwnProperty("type"))switch(r.type){default:return"type: enum value expected";case 0:case 1:case 2:case 3:case 4:case 5:case 11:case 13:case 6:case 7:case 8:case 9:case 10:case 12:case 14:break}if(r.f!=null&&r.hasOwnProperty("f")&&typeof r.f!="number")return"f: number expected";if(r.i!=null&&r.hasOwnProperty("i")&&!u.isInteger(r.i)&&!(r.i&&u.isInteger(r.i.low)&&u.isInteger(r.i.high)))return"i: integer|Long expected";if(r.s!=null&&r.hasOwnProperty("s")&&!(r.s&&typeof r.s.length=="number"||u.isString(r.s)))return"s: buffer expected";if(r.t!=null&&r.hasOwnProperty("t")){var i=d.onnx.TensorProto.verify(r.t);if(i)return"t."+i}if(r.g!=null&&r.hasOwnProperty("g")){var i=d.onnx.GraphProto.verify(r.g);if(i)return"g."+i}if(r.sparseTensor!=null&&r.hasOwnProperty("sparseTensor")){var i=d.onnx.SparseTensorProto.verify(r.sparseTensor);if(i)return"sparseTensor."+i}if(r.tp!=null&&r.hasOwnProperty("tp")){var i=d.onnx.TypeProto.verify(r.tp);if(i)return"tp."+i}if(r.floats!=null&&r.hasOwnProperty("floats")){if(!Array.isArray(r.floats))return"floats: array expected";for(var a=0;a<r.floats.length;++a)if(typeof r.floats[a]!="number")return"floats: number[] expected"}if(r.ints!=null&&r.hasOwnProperty("ints")){if(!Array.isArray(r.ints))return"ints: array expected";for(var a=0;a<r.ints.length;++a)if(!u.isInteger(r.ints[a])&&!(r.ints[a]&&u.isInteger(r.ints[a].low)&&u.isInteger(r.ints[a].high)))return"ints: integer|Long[] expected"}if(r.strings!=null&&r.hasOwnProperty("strings")){if(!Array.isArray(r.strings))return"strings: array expected";for(var a=0;a<r.strings.length;++a)if(!(r.strings[a]&&typeof r.strings[a].length=="number"||u.isString(r.strings[a])))return"strings: buffer[] expected"}if(r.tensors!=null&&r.hasOwnProperty("tensors")){if(!Array.isArray(r.tensors))return"tensors: array expected";for(var a=0;a<r.tensors.length;++a){var i=d.onnx.TensorProto.verify(r.tensors[a]);if(i)return"tensors."+i}}if(r.graphs!=null&&r.hasOwnProperty("graphs")){if(!Array.isArray(r.graphs))return"graphs: array expected";for(var a=0;a<r.graphs.length;++a){var i=d.onnx.GraphProto.verify(r.graphs[a]);if(i)return"graphs."+i}}if(r.sparseTensors!=null&&r.hasOwnProperty("sparseTensors")){if(!Array.isArray(r.sparseTensors))return"sparseTensors: array expected";for(var a=0;a<r.sparseTensors.length;++a){var i=d.onnx.SparseTensorProto.verify(r.sparseTensors[a]);if(i)return"sparseTensors."+i}}if(r.typeProtos!=null&&r.hasOwnProperty("typeProtos")){if(!Array.isArray(r.typeProtos))return"typeProtos: array expected";for(var a=0;a<r.typeProtos.length;++a){var i=d.onnx.TypeProto.verify(r.typeProtos[a]);if(i)return"typeProtos."+i}}return null},o.fromObject=function(r){if(r instanceof d.onnx.AttributeProto)return r;var i=new d.onnx.AttributeProto;switch(r.name!=null&&(i.name=String(r.name)),r.refAttrName!=null&&(i.refAttrName=String(r.refAttrName)),r.docString!=null&&(i.docString=String(r.docString)),r.type){default:if(typeof r.type=="number"){i.type=r.type;break}break;case"UNDEFINED":case 0:i.type=0;break;case"FLOAT":case 1:i.type=1;break;case"INT":case 2:i.type=2;break;case"STRING":case 3:i.type=3;break;case"TENSOR":case 4:i.type=4;break;case"GRAPH":case 5:i.type=5;break;case"SPARSE_TENSOR":case 11:i.type=11;break;case"TYPE_PROTO":case 13:i.type=13;break;case"FLOATS":case 6:i.type=6;break;case"INTS":case 7:i.type=7;break;case"STRINGS":case 8:i.type=8;break;case"TENSORS":case 9:i.type=9;break;case"GRAPHS":case 10:i.type=10;break;case"SPARSE_TENSORS":case 12:i.type=12;break;case"TYPE_PROTOS":case 14:i.type=14;break}if(r.f!=null&&(i.f=Number(r.f)),r.i!=null&&(u.Long?(i.i=u.Long.fromValue(r.i)).unsigned=!1:typeof r.i=="string"?i.i=parseInt(r.i,10):typeof r.i=="number"?i.i=r.i:typeof r.i=="object"&&(i.i=new u.LongBits(r.i.low>>>0,r.i.high>>>0).toNumber())),r.s!=null&&(typeof r.s=="string"?u.base64.decode(r.s,i.s=u.newBuffer(u.base64.length(r.s)),0):r.s.length>=0&&(i.s=r.s)),r.t!=null){if(typeof r.t!="object")throw TypeError(".onnx.AttributeProto.t: object expected");i.t=d.onnx.TensorProto.fromObject(r.t)}if(r.g!=null){if(typeof r.g!="object")throw TypeError(".onnx.AttributeProto.g: object expected");i.g=d.onnx.GraphProto.fromObject(r.g)}if(r.sparseTensor!=null){if(typeof r.sparseTensor!="object")throw TypeError(".onnx.AttributeProto.sparseTensor: object expected");i.sparseTensor=d.onnx.SparseTensorProto.fromObject(r.sparseTensor)}if(r.tp!=null){if(typeof r.tp!="object")throw TypeError(".onnx.AttributeProto.tp: object expected");i.tp=d.onnx.TypeProto.fromObject(r.tp)}if(r.floats){if(!Array.isArray(r.floats))throw TypeError(".onnx.AttributeProto.floats: array expected");i.floats=[];for(var a=0;a<r.floats.length;++a)i.floats[a]=Number(r.floats[a])}if(r.ints){if(!Array.isArray(r.ints))throw TypeError(".onnx.AttributeProto.ints: array expected");i.ints=[];for(var a=0;a<r.ints.length;++a)u.Long?(i.ints[a]=u.Long.fromValue(r.ints[a])).unsigned=!1:typeof r.ints[a]=="string"?i.ints[a]=parseInt(r.ints[a],10):typeof r.ints[a]=="number"?i.ints[a]=r.ints[a]:typeof r.ints[a]=="object"&&(i.ints[a]=new u.LongBits(r.ints[a].low>>>0,r.ints[a].high>>>0).toNumber())}if(r.strings){if(!Array.isArray(r.strings))throw TypeError(".onnx.AttributeProto.strings: array expected");i.strings=[];for(var a=0;a<r.strings.length;++a)typeof r.strings[a]=="string"?u.base64.decode(r.strings[a],i.strings[a]=u.newBuffer(u.base64.length(r.strings[a])),0):r.strings[a].length>=0&&(i.strings[a]=r.strings[a])}if(r.tensors){if(!Array.isArray(r.tensors))throw TypeError(".onnx.AttributeProto.tensors: array expected");i.tensors=[];for(var a=0;a<r.tensors.length;++a){if(typeof r.tensors[a]!="object")throw TypeError(".onnx.AttributeProto.tensors: object expected");i.tensors[a]=d.onnx.TensorProto.fromObject(r.tensors[a])}}if(r.graphs){if(!Array.isArray(r.graphs))throw TypeError(".onnx.AttributeProto.graphs: array expected");i.graphs=[];for(var a=0;a<r.graphs.length;++a){if(typeof r.graphs[a]!="object")throw TypeError(".onnx.AttributeProto.graphs: object expected");i.graphs[a]=d.onnx.GraphProto.fromObject(r.graphs[a])}}if(r.sparseTensors){if(!Array.isArray(r.sparseTensors))throw TypeError(".onnx.AttributeProto.sparseTensors: array expected");i.sparseTensors=[];for(var a=0;a<r.sparseTensors.length;++a){if(typeof r.sparseTensors[a]!="object")throw TypeError(".onnx.AttributeProto.sparseTensors: object expected");i.sparseTensors[a]=d.onnx.SparseTensorProto.fromObject(r.sparseTensors[a])}}if(r.typeProtos){if(!Array.isArray(r.typeProtos))throw TypeError(".onnx.AttributeProto.typeProtos: array expected");i.typeProtos=[];for(var a=0;a<r.typeProtos.length;++a){if(typeof r.typeProtos[a]!="object")throw TypeError(".onnx.AttributeProto.typeProtos: object expected");i.typeProtos[a]=d.onnx.TypeProto.fromObject(r.typeProtos[a])}}return i},o.toObject=function(r,i){i||(i={});var a={};if((i.arrays||i.defaults)&&(a.floats=[],a.ints=[],a.strings=[],a.tensors=[],a.graphs=[],a.typeProtos=[],a.sparseTensors=[]),i.defaults){if(a.name="",a.f=0,u.Long){var c=new u.Long(0,0,!1);a.i=i.longs===String?c.toString():i.longs===Number?c.toNumber():c}else a.i=i.longs===String?"0":0;i.bytes===String?a.s="":(a.s=[],i.bytes!==Array&&(a.s=u.newBuffer(a.s))),a.t=null,a.g=null,a.docString="",a.tp=null,a.type=i.enums===String?"UNDEFINED":0,a.refAttrName="",a.sparseTensor=null}if(r.name!=null&&r.hasOwnProperty("name")&&(a.name=r.name),r.f!=null&&r.hasOwnProperty("f")&&(a.f=i.json&&!isFinite(r.f)?String(r.f):r.f),r.i!=null&&r.hasOwnProperty("i")&&(typeof r.i=="number"?a.i=i.longs===String?String(r.i):r.i:a.i=i.longs===String?u.Long.prototype.toString.call(r.i):i.longs===Number?new u.LongBits(r.i.low>>>0,r.i.high>>>0).toNumber():r.i),r.s!=null&&r.hasOwnProperty("s")&&(a.s=i.bytes===String?u.base64.encode(r.s,0,r.s.length):i.bytes===Array?Array.prototype.slice.call(r.s):r.s),r.t!=null&&r.hasOwnProperty("t")&&(a.t=d.onnx.TensorProto.toObject(r.t,i)),r.g!=null&&r.hasOwnProperty("g")&&(a.g=d.onnx.GraphProto.toObject(r.g,i)),r.floats&&r.floats.length){a.floats=[];for(var h=0;h<r.floats.length;++h)a.floats[h]=i.json&&!isFinite(r.floats[h])?String(r.floats[h]):r.floats[h]}if(r.ints&&r.ints.length){a.ints=[];for(var h=0;h<r.ints.length;++h)typeof r.ints[h]=="number"?a.ints[h]=i.longs===String?String(r.ints[h]):r.ints[h]:a.ints[h]=i.longs===String?u.Long.prototype.toString.call(r.ints[h]):i.longs===Number?new u.LongBits(r.ints[h].low>>>0,r.ints[h].high>>>0).toNumber():r.ints[h]}if(r.strings&&r.strings.length){a.strings=[];for(var h=0;h<r.strings.length;++h)a.strings[h]=i.bytes===String?u.base64.encode(r.strings[h],0,r.strings[h].length):i.bytes===Array?Array.prototype.slice.call(r.strings[h]):r.strings[h]}if(r.tensors&&r.tensors.length){a.tensors=[];for(var h=0;h<r.tensors.length;++h)a.tensors[h]=d.onnx.TensorProto.toObject(r.tensors[h],i)}if(r.graphs&&r.graphs.length){a.graphs=[];for(var h=0;h<r.graphs.length;++h)a.graphs[h]=d.onnx.GraphProto.toObject(r.graphs[h],i)}if(r.docString!=null&&r.hasOwnProperty("docString")&&(a.docString=r.docString),r.tp!=null&&r.hasOwnProperty("tp")&&(a.tp=d.onnx.TypeProto.toObject(r.tp,i)),r.typeProtos&&r.typeProtos.length){a.typeProtos=[];for(var h=0;h<r.typeProtos.length;++h)a.typeProtos[h]=d.onnx.TypeProto.toObject(r.typeProtos[h],i)}if(r.type!=null&&r.hasOwnProperty("type")&&(a.type=i.enums===String?d.onnx.AttributeProto.AttributeType[r.type]===void 0?r.type:d.onnx.AttributeProto.AttributeType[r.type]:r.type),r.refAttrName!=null&&r.hasOwnProperty("refAttrName")&&(a.refAttrName=r.refAttrName),r.sparseTensor!=null&&r.hasOwnProperty("sparseTensor")&&(a.sparseTensor=d.onnx.SparseTensorProto.toObject(r.sparseTensor,i)),r.sparseTensors&&r.sparseTensors.length){a.sparseTensors=[];for(var h=0;h<r.sparseTensors.length;++h)a.sparseTensors[h]=d.onnx.SparseTensorProto.toObject(r.sparseTensors[h],i)}return a},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.AttributeProto"},o.AttributeType=(function(){var r={},i=Object.create(r);return i[r[0]="UNDEFINED"]=0,i[r[1]="FLOAT"]=1,i[r[2]="INT"]=2,i[r[3]="STRING"]=3,i[r[4]="TENSOR"]=4,i[r[5]="GRAPH"]=5,i[r[11]="SPARSE_TENSOR"]=11,i[r[13]="TYPE_PROTO"]=13,i[r[6]="FLOATS"]=6,i[r[7]="INTS"]=7,i[r[8]="STRINGS"]=8,i[r[9]="TENSORS"]=9,i[r[10]="GRAPHS"]=10,i[r[12]="SPARSE_TENSORS"]=12,i[r[14]="TYPE_PROTOS"]=14,i})(),o})(),p.ValueInfoProto=(function(){function o(r){if(r)for(var i=Object.keys(r),a=0;a<i.length;++a)r[i[a]]!=null&&(this[i[a]]=r[i[a]])}return o.prototype.name="",o.prototype.type=null,o.prototype.docString="",o.create=function(r){return new o(r)},o.encode=function(r,i){return i||(i=l.create()),r.name!=null&&Object.hasOwnProperty.call(r,"name")&&i.uint32(10).string(r.name),r.type!=null&&Object.hasOwnProperty.call(r,"type")&&d.onnx.TypeProto.encode(r.type,i.uint32(18).fork()).ldelim(),r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(26).string(r.docString),i},o.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},o.decode=function(r,i){r instanceof s||(r=s.create(r));for(var a=i===void 0?r.len:r.pos+i,c=new d.onnx.ValueInfoProto;r.pos<a;){var h=r.uint32();switch(h>>>3){case 1:{c.name=r.string();break}case 2:{c.type=d.onnx.TypeProto.decode(r,r.uint32());break}case 3:{c.docString=r.string();break}default:r.skipType(h&7);break}}return c},o.decodeDelimited=function(r){return r instanceof s||(r=new s(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.name!=null&&r.hasOwnProperty("name")&&!u.isString(r.name))return"name: string expected";if(r.type!=null&&r.hasOwnProperty("type")){var i=d.onnx.TypeProto.verify(r.type);if(i)return"type."+i}return r.docString!=null&&r.hasOwnProperty("docString")&&!u.isString(r.docString)?"docString: string expected":null},o.fromObject=function(r){if(r instanceof d.onnx.ValueInfoProto)return r;var i=new d.onnx.ValueInfoProto;if(r.name!=null&&(i.name=String(r.name)),r.type!=null){if(typeof r.type!="object")throw TypeError(".onnx.ValueInfoProto.type: object expected");i.type=d.onnx.TypeProto.fromObject(r.type)}return r.docString!=null&&(i.docString=String(r.docString)),i},o.toObject=function(r,i){i||(i={});var a={};return i.defaults&&(a.name="",a.type=null,a.docString=""),r.name!=null&&r.hasOwnProperty("name")&&(a.name=r.name),r.type!=null&&r.hasOwnProperty("type")&&(a.type=d.onnx.TypeProto.toObject(r.type,i)),r.docString!=null&&r.hasOwnProperty("docString")&&(a.docString=r.docString),a},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.ValueInfoProto"},o})(),p.NodeProto=(function(){function o(r){if(this.input=[],this.output=[],this.attribute=[],r)for(var i=Object.keys(r),a=0;a<i.length;++a)r[i[a]]!=null&&(this[i[a]]=r[i[a]])}return o.prototype.input=u.emptyArray,o.prototype.output=u.emptyArray,o.prototype.name="",o.prototype.opType="",o.prototype.domain="",o.prototype.attribute=u.emptyArray,o.prototype.docString="",o.create=function(r){return new o(r)},o.encode=function(r,i){if(i||(i=l.create()),r.input!=null&&r.input.length)for(var a=0;a<r.input.length;++a)i.uint32(10).string(r.input[a]);if(r.output!=null&&r.output.length)for(var a=0;a<r.output.length;++a)i.uint32(18).string(r.output[a]);if(r.name!=null&&Object.hasOwnProperty.call(r,"name")&&i.uint32(26).string(r.name),r.opType!=null&&Object.hasOwnProperty.call(r,"opType")&&i.uint32(34).string(r.opType),r.attribute!=null&&r.attribute.length)for(var a=0;a<r.attribute.length;++a)d.onnx.AttributeProto.encode(r.attribute[a],i.uint32(42).fork()).ldelim();return r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(50).string(r.docString),r.domain!=null&&Object.hasOwnProperty.call(r,"domain")&&i.uint32(58).string(r.domain),i},o.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},o.decode=function(r,i){r instanceof s||(r=s.create(r));for(var a=i===void 0?r.len:r.pos+i,c=new d.onnx.NodeProto;r.pos<a;){var h=r.uint32();switch(h>>>3){case 1:{c.input&&c.input.length||(c.input=[]),c.input.push(r.string());break}case 2:{c.output&&c.output.length||(c.output=[]),c.output.push(r.string());break}case 3:{c.name=r.string();break}case 4:{c.opType=r.string();break}case 7:{c.domain=r.string();break}case 5:{c.attribute&&c.attribute.length||(c.attribute=[]),c.attribute.push(d.onnx.AttributeProto.decode(r,r.uint32()));break}case 6:{c.docString=r.string();break}default:r.skipType(h&7);break}}return c},o.decodeDelimited=function(r){return r instanceof s||(r=new s(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.input!=null&&r.hasOwnProperty("input")){if(!Array.isArray(r.input))return"input: array expected";for(var i=0;i<r.input.length;++i)if(!u.isString(r.input[i]))return"input: string[] expected"}if(r.output!=null&&r.hasOwnProperty("output")){if(!Array.isArray(r.output))return"output: array expected";for(var i=0;i<r.output.length;++i)if(!u.isString(r.output[i]))return"output: string[] expected"}if(r.name!=null&&r.hasOwnProperty("name")&&!u.isString(r.name))return"name: string expected";if(r.opType!=null&&r.hasOwnProperty("opType")&&!u.isString(r.opType))return"opType: string expected";if(r.domain!=null&&r.hasOwnProperty("domain")&&!u.isString(r.domain))return"domain: string expected";if(r.attribute!=null&&r.hasOwnProperty("attribute")){if(!Array.isArray(r.attribute))return"attribute: array expected";for(var i=0;i<r.attribute.length;++i){var a=d.onnx.AttributeProto.verify(r.attribute[i]);if(a)return"attribute."+a}}return r.docString!=null&&r.hasOwnProperty("docString")&&!u.isString(r.docString)?"docString: string expected":null},o.fromObject=function(r){if(r instanceof d.onnx.NodeProto)return r;var i=new d.onnx.NodeProto;if(r.input){if(!Array.isArray(r.input))throw TypeError(".onnx.NodeProto.input: array expected");i.input=[];for(var a=0;a<r.input.length;++a)i.input[a]=String(r.input[a])}if(r.output){if(!Array.isArray(r.output))throw TypeError(".onnx.NodeProto.output: array expected");i.output=[];for(var a=0;a<r.output.length;++a)i.output[a]=String(r.output[a])}if(r.name!=null&&(i.name=String(r.name)),r.opType!=null&&(i.opType=String(r.opType)),r.domain!=null&&(i.domain=String(r.domain)),r.attribute){if(!Array.isArray(r.attribute))throw TypeError(".onnx.NodeProto.attribute: array expected");i.attribute=[];for(var a=0;a<r.attribute.length;++a){if(typeof r.attribute[a]!="object")throw TypeError(".onnx.NodeProto.attribute: object expected");i.attribute[a]=d.onnx.AttributeProto.fromObject(r.attribute[a])}}return r.docString!=null&&(i.docString=String(r.docString)),i},o.toObject=function(r,i){i||(i={});var a={};if((i.arrays||i.defaults)&&(a.input=[],a.output=[],a.attribute=[]),i.defaults&&(a.name="",a.opType="",a.docString="",a.domain=""),r.input&&r.input.length){a.input=[];for(var c=0;c<r.input.length;++c)a.input[c]=r.input[c]}if(r.output&&r.output.length){a.output=[];for(var c=0;c<r.output.length;++c)a.output[c]=r.output[c]}if(r.name!=null&&r.hasOwnProperty("name")&&(a.name=r.name),r.opType!=null&&r.hasOwnProperty("opType")&&(a.opType=r.opType),r.attribute&&r.attribute.length){a.attribute=[];for(var c=0;c<r.attribute.length;++c)a.attribute[c]=d.onnx.AttributeProto.toObject(r.attribute[c],i)}return r.docString!=null&&r.hasOwnProperty("docString")&&(a.docString=r.docString),r.domain!=null&&r.hasOwnProperty("domain")&&(a.domain=r.domain),a},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.NodeProto"},o})(),p.TrainingInfoProto=(function(){function o(r){if(this.initializationBinding=[],this.updateBinding=[],r)for(var i=Object.keys(r),a=0;a<i.length;++a)r[i[a]]!=null&&(this[i[a]]=r[i[a]])}return o.prototype.initialization=null,o.prototype.algorithm=null,o.prototype.initializationBinding=u.emptyArray,o.prototype.updateBinding=u.emptyArray,o.create=function(r){return new o(r)},o.encode=function(r,i){if(i||(i=l.create()),r.initialization!=null&&Object.hasOwnProperty.call(r,"initialization")&&d.onnx.GraphProto.encode(r.initialization,i.uint32(10).fork()).ldelim(),r.algorithm!=null&&Object.hasOwnProperty.call(r,"algorithm")&&d.onnx.GraphProto.encode(r.algorithm,i.uint32(18).fork()).ldelim(),r.initializationBinding!=null&&r.initializationBinding.length)for(var a=0;a<r.initializationBinding.length;++a)d.onnx.StringStringEntryProto.encode(r.initializationBinding[a],i.uint32(26).fork()).ldelim();if(r.updateBinding!=null&&r.updateBinding.length)for(var a=0;a<r.updateBinding.length;++a)d.onnx.StringStringEntryProto.encode(r.updateBinding[a],i.uint32(34).fork()).ldelim();return i},o.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},o.decode=function(r,i){r instanceof s||(r=s.create(r));for(var a=i===void 0?r.len:r.pos+i,c=new d.onnx.TrainingInfoProto;r.pos<a;){var h=r.uint32();switch(h>>>3){case 1:{c.initialization=d.onnx.GraphProto.decode(r,r.uint32());break}case 2:{c.algorithm=d.onnx.GraphProto.decode(r,r.uint32());break}case 3:{c.initializationBinding&&c.initializationBinding.length||(c.initializationBinding=[]),c.initializationBinding.push(d.onnx.StringStringEntryProto.decode(r,r.uint32()));break}case 4:{c.updateBinding&&c.updateBinding.length||(c.updateBinding=[]),c.updateBinding.push(d.onnx.StringStringEntryProto.decode(r,r.uint32()));break}default:r.skipType(h&7);break}}return c},o.decodeDelimited=function(r){return r instanceof s||(r=new s(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.initialization!=null&&r.hasOwnProperty("initialization")){var i=d.onnx.GraphProto.verify(r.initialization);if(i)return"initialization."+i}if(r.algorithm!=null&&r.hasOwnProperty("algorithm")){var i=d.onnx.GraphProto.verify(r.algorithm);if(i)return"algorithm."+i}if(r.initializationBinding!=null&&r.hasOwnProperty("initializationBinding")){if(!Array.isArray(r.initializationBinding))return"initializationBinding: array expected";for(var a=0;a<r.initializationBinding.length;++a){var i=d.onnx.StringStringEntryProto.verify(r.initializationBinding[a]);if(i)return"initializationBinding."+i}}if(r.updateBinding!=null&&r.hasOwnProperty("updateBinding")){if(!Array.isArray(r.updateBinding))return"updateBinding: array expected";for(var a=0;a<r.updateBinding.length;++a){var i=d.onnx.StringStringEntryProto.verify(r.updateBinding[a]);if(i)return"updateBinding."+i}}return null},o.fromObject=function(r){if(r instanceof d.onnx.TrainingInfoProto)return r;var i=new d.onnx.TrainingInfoProto;if(r.initialization!=null){if(typeof r.initialization!="object")throw TypeError(".onnx.TrainingInfoProto.initialization: object expected");i.initialization=d.onnx.GraphProto.fromObject(r.initialization)}if(r.algorithm!=null){if(typeof r.algorithm!="object")throw TypeError(".onnx.TrainingInfoProto.algorithm: object expected");i.algorithm=d.onnx.GraphProto.fromObject(r.algorithm)}if(r.initializationBinding){if(!Array.isArray(r.initializationBinding))throw TypeError(".onnx.TrainingInfoProto.initializationBinding: array expected");i.initializationBinding=[];for(var a=0;a<r.initializationBinding.length;++a){if(typeof r.initializationBinding[a]!="object")throw TypeError(".onnx.TrainingInfoProto.initializationBinding: object expected");i.initializationBinding[a]=d.onnx.StringStringEntryProto.fromObject(r.initializationBinding[a])}}if(r.updateBinding){if(!Array.isArray(r.updateBinding))throw TypeError(".onnx.TrainingInfoProto.updateBinding: array expected");i.updateBinding=[];for(var a=0;a<r.updateBinding.length;++a){if(typeof r.updateBinding[a]!="object")throw TypeError(".onnx.TrainingInfoProto.updateBinding: object expected");i.updateBinding[a]=d.onnx.StringStringEntryProto.fromObject(r.updateBinding[a])}}return i},o.toObject=function(r,i){i||(i={});var a={};if((i.arrays||i.defaults)&&(a.initializationBinding=[],a.updateBinding=[]),i.defaults&&(a.initialization=null,a.algorithm=null),r.initialization!=null&&r.hasOwnProperty("initialization")&&(a.initialization=d.onnx.GraphProto.toObject(r.initialization,i)),r.algorithm!=null&&r.hasOwnProperty("algorithm")&&(a.algorithm=d.onnx.GraphProto.toObject(r.algorithm,i)),r.initializationBinding&&r.initializationBinding.length){a.initializationBinding=[];for(var c=0;c<r.initializationBinding.length;++c)a.initializationBinding[c]=d.onnx.StringStringEntryProto.toObject(r.initializationBinding[c],i)}if(r.updateBinding&&r.updateBinding.length){a.updateBinding=[];for(var c=0;c<r.updateBinding.length;++c)a.updateBinding[c]=d.onnx.StringStringEntryProto.toObject(r.updateBinding[c],i)}return a},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.TrainingInfoProto"},o})(),p.ModelProto=(function(){function o(r){if(this.opsetImport=[],this.metadataProps=[],this.trainingInfo=[],this.functions=[],r)for(var i=Object.keys(r),a=0;a<i.length;++a)r[i[a]]!=null&&(this[i[a]]=r[i[a]])}return o.prototype.irVersion=u.Long?u.Long.fromBits(0,0,!1):0,o.prototype.opsetImport=u.emptyArray,o.prototype.producerName="",o.prototype.producerVersion="",o.prototype.domain="",o.prototype.modelVersion=u.Long?u.Long.fromBits(0,0,!1):0,o.prototype.docString="",o.prototype.graph=null,o.prototype.metadataProps=u.emptyArray,o.prototype.trainingInfo=u.emptyArray,o.prototype.functions=u.emptyArray,o.create=function(r){return new o(r)},o.encode=function(r,i){if(i||(i=l.create()),r.irVersion!=null&&Object.hasOwnProperty.call(r,"irVersion")&&i.uint32(8).int64(r.irVersion),r.producerName!=null&&Object.hasOwnProperty.call(r,"producerName")&&i.uint32(18).string(r.producerName),r.producerVersion!=null&&Object.hasOwnProperty.call(r,"producerVersion")&&i.uint32(26).string(r.producerVersion),r.domain!=null&&Object.hasOwnProperty.call(r,"domain")&&i.uint32(34).string(r.domain),r.modelVersion!=null&&Object.hasOwnProperty.call(r,"modelVersion")&&i.uint32(40).int64(r.modelVersion),r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(50).string(r.docString),r.graph!=null&&Object.hasOwnProperty.call(r,"graph")&&d.onnx.GraphProto.encode(r.graph,i.uint32(58).fork()).ldelim(),r.opsetImport!=null&&r.opsetImport.length)for(var a=0;a<r.opsetImport.length;++a)d.onnx.OperatorSetIdProto.encode(r.opsetImport[a],i.uint32(66).fork()).ldelim();if(r.metadataProps!=null&&r.metadataProps.length)for(var a=0;a<r.metadataProps.length;++a)d.onnx.StringStringEntryProto.encode(r.metadataProps[a],i.uint32(114).fork()).ldelim();if(r.trainingInfo!=null&&r.trainingInfo.length)for(var a=0;a<r.trainingInfo.length;++a)d.onnx.TrainingInfoProto.encode(r.trainingInfo[a],i.uint32(162).fork()).ldelim();if(r.functions!=null&&r.functions.length)for(var a=0;a<r.functions.length;++a)d.onnx.FunctionProto.encode(r.functions[a],i.uint32(202).fork()).ldelim();return i},o.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},o.decode=function(r,i){r instanceof s||(r=s.create(r));for(var a=i===void 0?r.len:r.pos+i,c=new d.onnx.ModelProto;r.pos<a;){var h=r.uint32();switch(h>>>3){case 1:{c.irVersion=r.int64();break}case 8:{c.opsetImport&&c.opsetImport.length||(c.opsetImport=[]),c.opsetImport.push(d.onnx.OperatorSetIdProto.decode(r,r.uint32()));break}case 2:{c.producerName=r.string();break}case 3:{c.producerVersion=r.string();break}case 4:{c.domain=r.string();break}case 5:{c.modelVersion=r.int64();break}case 6:{c.docString=r.string();break}case 7:{c.graph=d.onnx.GraphProto.decode(r,r.uint32());break}case 14:{c.metadataProps&&c.metadataProps.length||(c.metadataProps=[]),c.metadataProps.push(d.onnx.StringStringEntryProto.decode(r,r.uint32()));break}case 20:{c.trainingInfo&&c.trainingInfo.length||(c.trainingInfo=[]),c.trainingInfo.push(d.onnx.TrainingInfoProto.decode(r,r.uint32()));break}case 25:{c.functions&&c.functions.length||(c.functions=[]),c.functions.push(d.onnx.FunctionProto.decode(r,r.uint32()));break}default:r.skipType(h&7);break}}return c},o.decodeDelimited=function(r){return r instanceof s||(r=new s(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.irVersion!=null&&r.hasOwnProperty("irVersion")&&!u.isInteger(r.irVersion)&&!(r.irVersion&&u.isInteger(r.irVersion.low)&&u.isInteger(r.irVersion.high)))return"irVersion: integer|Long expected";if(r.opsetImport!=null&&r.hasOwnProperty("opsetImport")){if(!Array.isArray(r.opsetImport))return"opsetImport: array expected";for(var i=0;i<r.opsetImport.length;++i){var a=d.onnx.OperatorSetIdProto.verify(r.opsetImport[i]);if(a)return"opsetImport."+a}}if(r.producerName!=null&&r.hasOwnProperty("producerName")&&!u.isString(r.producerName))return"producerName: string expected";if(r.producerVersion!=null&&r.hasOwnProperty("producerVersion")&&!u.isString(r.producerVersion))return"producerVersion: string expected";if(r.domain!=null&&r.hasOwnProperty("domain")&&!u.isString(r.domain))return"domain: string expected";if(r.modelVersion!=null&&r.hasOwnProperty("modelVersion")&&!u.isInteger(r.modelVersion)&&!(r.modelVersion&&u.isInteger(r.modelVersion.low)&&u.isInteger(r.modelVersion.high)))return"modelVersion: integer|Long expected";if(r.docString!=null&&r.hasOwnProperty("docString")&&!u.isString(r.docString))return"docString: string expected";if(r.graph!=null&&r.hasOwnProperty("graph")){var a=d.onnx.GraphProto.verify(r.graph);if(a)return"graph."+a}if(r.metadataProps!=null&&r.hasOwnProperty("metadataProps")){if(!Array.isArray(r.metadataProps))return"metadataProps: array expected";for(var i=0;i<r.metadataProps.length;++i){var a=d.onnx.StringStringEntryProto.verify(r.metadataProps[i]);if(a)return"metadataProps."+a}}if(r.trainingInfo!=null&&r.hasOwnProperty("trainingInfo")){if(!Array.isArray(r.trainingInfo))return"trainingInfo: array expected";for(var i=0;i<r.trainingInfo.length;++i){var a=d.onnx.TrainingInfoProto.verify(r.trainingInfo[i]);if(a)return"trainingInfo."+a}}if(r.functions!=null&&r.hasOwnProperty("functions")){if(!Array.isArray(r.functions))return"functions: array expected";for(var i=0;i<r.functions.length;++i){var a=d.onnx.FunctionProto.verify(r.functions[i]);if(a)return"functions."+a}}return null},o.fromObject=function(r){if(r instanceof d.onnx.ModelProto)return r;var i=new d.onnx.ModelProto;if(r.irVersion!=null&&(u.Long?(i.irVersion=u.Long.fromValue(r.irVersion)).unsigned=!1:typeof r.irVersion=="string"?i.irVersion=parseInt(r.irVersion,10):typeof r.irVersion=="number"?i.irVersion=r.irVersion:typeof r.irVersion=="object"&&(i.irVersion=new u.LongBits(r.irVersion.low>>>0,r.irVersion.high>>>0).toNumber())),r.opsetImport){if(!Array.isArray(r.opsetImport))throw TypeError(".onnx.ModelProto.opsetImport: array expected");i.opsetImport=[];for(var a=0;a<r.opsetImport.length;++a){if(typeof r.opsetImport[a]!="object")throw TypeError(".onnx.ModelProto.opsetImport: object expected");i.opsetImport[a]=d.onnx.OperatorSetIdProto.fromObject(r.opsetImport[a])}}if(r.producerName!=null&&(i.producerName=String(r.producerName)),r.producerVersion!=null&&(i.producerVersion=String(r.producerVersion)),r.domain!=null&&(i.domain=String(r.domain)),r.modelVersion!=null&&(u.Long?(i.modelVersion=u.Long.fromValue(r.modelVersion)).unsigned=!1:typeof r.modelVersion=="string"?i.modelVersion=parseInt(r.modelVersion,10):typeof r.modelVersion=="number"?i.modelVersion=r.modelVersion:typeof r.modelVersion=="object"&&(i.modelVersion=new u.LongBits(r.modelVersion.low>>>0,r.modelVersion.high>>>0).toNumber())),r.docString!=null&&(i.docString=String(r.docString)),r.graph!=null){if(typeof r.graph!="object")throw TypeError(".onnx.ModelProto.graph: object expected");i.graph=d.onnx.GraphProto.fromObject(r.graph)}if(r.metadataProps){if(!Array.isArray(r.metadataProps))throw TypeError(".onnx.ModelProto.metadataProps: array expected");i.metadataProps=[];for(var a=0;a<r.metadataProps.length;++a){if(typeof r.metadataProps[a]!="object")throw TypeError(".onnx.ModelProto.metadataProps: object expected");i.metadataProps[a]=d.onnx.StringStringEntryProto.fromObject(r.metadataProps[a])}}if(r.trainingInfo){if(!Array.isArray(r.trainingInfo))throw TypeError(".onnx.ModelProto.trainingInfo: array expected");i.trainingInfo=[];for(var a=0;a<r.trainingInfo.length;++a){if(typeof r.trainingInfo[a]!="object")throw TypeError(".onnx.ModelProto.trainingInfo: object expected");i.trainingInfo[a]=d.onnx.TrainingInfoProto.fromObject(r.trainingInfo[a])}}if(r.functions){if(!Array.isArray(r.functions))throw TypeError(".onnx.ModelProto.functions: array expected");i.functions=[];for(var a=0;a<r.functions.length;++a){if(typeof r.functions[a]!="object")throw TypeError(".onnx.ModelProto.functions: object expected");i.functions[a]=d.onnx.FunctionProto.fromObject(r.functions[a])}}return i},o.toObject=function(r,i){i||(i={});var a={};if((i.arrays||i.defaults)&&(a.opsetImport=[],a.metadataProps=[],a.trainingInfo=[],a.functions=[]),i.defaults){if(u.Long){var c=new u.Long(0,0,!1);a.irVersion=i.longs===String?c.toString():i.longs===Number?c.toNumber():c}else a.irVersion=i.longs===String?"0":0;if(a.producerName="",a.producerVersion="",a.domain="",u.Long){var c=new u.Long(0,0,!1);a.modelVersion=i.longs===String?c.toString():i.longs===Number?c.toNumber():c}else a.modelVersion=i.longs===String?"0":0;a.docString="",a.graph=null}if(r.irVersion!=null&&r.hasOwnProperty("irVersion")&&(typeof r.irVersion=="number"?a.irVersion=i.longs===String?String(r.irVersion):r.irVersion:a.irVersion=i.longs===String?u.Long.prototype.toString.call(r.irVersion):i.longs===Number?new u.LongBits(r.irVersion.low>>>0,r.irVersion.high>>>0).toNumber():r.irVersion),r.producerName!=null&&r.hasOwnProperty("producerName")&&(a.producerName=r.producerName),r.producerVersion!=null&&r.hasOwnProperty("producerVersion")&&(a.producerVersion=r.producerVersion),r.domain!=null&&r.hasOwnProperty("domain")&&(a.domain=r.domain),r.modelVersion!=null&&r.hasOwnProperty("modelVersion")&&(typeof r.modelVersion=="number"?a.modelVersion=i.longs===String?String(r.modelVersion):r.modelVersion:a.modelVersion=i.longs===String?u.Long.prototype.toString.call(r.modelVersion):i.longs===Number?new u.LongBits(r.modelVersion.low>>>0,r.modelVersion.high>>>0).toNumber():r.modelVersion),r.docString!=null&&r.hasOwnProperty("docString")&&(a.docString=r.docString),r.graph!=null&&r.hasOwnProperty("graph")&&(a.graph=d.onnx.GraphProto.toObject(r.graph,i)),r.opsetImport&&r.opsetImport.length){a.opsetImport=[];for(var h=0;h<r.opsetImport.length;++h)a.opsetImport[h]=d.onnx.OperatorSetIdProto.toObject(r.opsetImport[h],i)}if(r.metadataProps&&r.metadataProps.length){a.metadataProps=[];for(var h=0;h<r.metadataProps.length;++h)a.metadataProps[h]=d.onnx.StringStringEntryProto.toObject(r.metadataProps[h],i)}if(r.trainingInfo&&r.trainingInfo.length){a.trainingInfo=[];for(var h=0;h<r.trainingInfo.length;++h)a.trainingInfo[h]=d.onnx.TrainingInfoProto.toObject(r.trainingInfo[h],i)}if(r.functions&&r.functions.length){a.functions=[];for(var h=0;h<r.functions.length;++h)a.functions[h]=d.onnx.FunctionProto.toObject(r.functions[h],i)}return a},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.ModelProto"},o})(),p.StringStringEntryProto=(function(){function o(r){if(r)for(var i=Object.keys(r),a=0;a<i.length;++a)r[i[a]]!=null&&(this[i[a]]=r[i[a]])}return o.prototype.key="",o.prototype.value="",o.create=function(r){return new o(r)},o.encode=function(r,i){return i||(i=l.create()),r.key!=null&&Object.hasOwnProperty.call(r,"key")&&i.uint32(10).string(r.key),r.value!=null&&Object.hasOwnProperty.call(r,"value")&&i.uint32(18).string(r.value),i},o.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},o.decode=function(r,i){r instanceof s||(r=s.create(r));for(var a=i===void 0?r.len:r.pos+i,c=new d.onnx.StringStringEntryProto;r.pos<a;){var h=r.uint32();switch(h>>>3){case 1:{c.key=r.string();break}case 2:{c.value=r.string();break}default:r.skipType(h&7);break}}return c},o.decodeDelimited=function(r){return r instanceof s||(r=new s(r)),this.decode(r,r.uint32())},o.verify=function(r){return typeof r!="object"||r===null?"object expected":r.key!=null&&r.hasOwnProperty("key")&&!u.isString(r.key)?"key: string expected":r.value!=null&&r.hasOwnProperty("value")&&!u.isString(r.value)?"value: string expected":null},o.fromObject=function(r){if(r instanceof d.onnx.StringStringEntryProto)return r;var i=new d.onnx.StringStringEntryProto;return r.key!=null&&(i.key=String(r.key)),r.value!=null&&(i.value=String(r.value)),i},o.toObject=function(r,i){i||(i={});var a={};return i.defaults&&(a.key="",a.value=""),r.key!=null&&r.hasOwnProperty("key")&&(a.key=r.key),r.value!=null&&r.hasOwnProperty("value")&&(a.value=r.value),a},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.StringStringEntryProto"},o})(),p.TensorAnnotation=(function(){function o(r){if(this.quantParameterTensorNames=[],r)for(var i=Object.keys(r),a=0;a<i.length;++a)r[i[a]]!=null&&(this[i[a]]=r[i[a]])}return o.prototype.tensorName="",o.prototype.quantParameterTensorNames=u.emptyArray,o.create=function(r){return new o(r)},o.encode=function(r,i){if(i||(i=l.create()),r.tensorName!=null&&Object.hasOwnProperty.call(r,"tensorName")&&i.uint32(10).string(r.tensorName),r.quantParameterTensorNames!=null&&r.quantParameterTensorNames.length)for(var a=0;a<r.quantParameterTensorNames.length;++a)d.onnx.StringStringEntryProto.encode(r.quantParameterTensorNames[a],i.uint32(18).fork()).ldelim();return i},o.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},o.decode=function(r,i){r instanceof s||(r=s.create(r));for(var a=i===void 0?r.len:r.pos+i,c=new d.onnx.TensorAnnotation;r.pos<a;){var h=r.uint32();switch(h>>>3){case 1:{c.tensorName=r.string();break}case 2:{c.quantParameterTensorNames&&c.quantParameterTensorNames.length||(c.quantParameterTensorNames=[]),c.quantParameterTensorNames.push(d.onnx.StringStringEntryProto.decode(r,r.uint32()));break}default:r.skipType(h&7);break}}return c},o.decodeDelimited=function(r){return r instanceof s||(r=new s(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.tensorName!=null&&r.hasOwnProperty("tensorName")&&!u.isString(r.tensorName))return"tensorName: string expected";if(r.quantParameterTensorNames!=null&&r.hasOwnProperty("quantParameterTensorNames")){if(!Array.isArray(r.quantParameterTensorNames))return"quantParameterTensorNames: array expected";for(var i=0;i<r.quantParameterTensorNames.length;++i){var a=d.onnx.StringStringEntryProto.verify(r.quantParameterTensorNames[i]);if(a)return"quantParameterTensorNames."+a}}return null},o.fromObject=function(r){if(r instanceof d.onnx.TensorAnnotation)return r;var i=new d.onnx.TensorAnnotation;if(r.tensorName!=null&&(i.tensorName=String(r.tensorName)),r.quantParameterTensorNames){if(!Array.isArray(r.quantParameterTensorNames))throw TypeError(".onnx.TensorAnnotation.quantParameterTensorNames: array expected");i.quantParameterTensorNames=[];for(var a=0;a<r.quantParameterTensorNames.length;++a){if(typeof r.quantParameterTensorNames[a]!="object")throw TypeError(".onnx.TensorAnnotation.quantParameterTensorNames: object expected");i.quantParameterTensorNames[a]=d.onnx.StringStringEntryProto.fromObject(r.quantParameterTensorNames[a])}}return i},o.toObject=function(r,i){i||(i={});var a={};if((i.arrays||i.defaults)&&(a.quantParameterTensorNames=[]),i.defaults&&(a.tensorName=""),r.tensorName!=null&&r.hasOwnProperty("tensorName")&&(a.tensorName=r.tensorName),r.quantParameterTensorNames&&r.quantParameterTensorNames.length){a.quantParameterTensorNames=[];for(var c=0;c<r.quantParameterTensorNames.length;++c)a.quantParameterTensorNames[c]=d.onnx.StringStringEntryProto.toObject(r.quantParameterTensorNames[c],i)}return a},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.TensorAnnotation"},o})(),p.GraphProto=(function(){function o(r){if(this.node=[],this.initializer=[],this.sparseInitializer=[],this.input=[],this.output=[],this.valueInfo=[],this.quantizationAnnotation=[],r)for(var i=Object.keys(r),a=0;a<i.length;++a)r[i[a]]!=null&&(this[i[a]]=r[i[a]])}return o.prototype.node=u.emptyArray,o.prototype.name="",o.prototype.initializer=u.emptyArray,o.prototype.sparseInitializer=u.emptyArray,o.prototype.docString="",o.prototype.input=u.emptyArray,o.prototype.output=u.emptyArray,o.prototype.valueInfo=u.emptyArray,o.prototype.quantizationAnnotation=u.emptyArray,o.create=function(r){return new o(r)},o.encode=function(r,i){if(i||(i=l.create()),r.node!=null&&r.node.length)for(var a=0;a<r.node.length;++a)d.onnx.NodeProto.encode(r.node[a],i.uint32(10).fork()).ldelim();if(r.name!=null&&Object.hasOwnProperty.call(r,"name")&&i.uint32(18).string(r.name),r.initializer!=null&&r.initializer.length)for(var a=0;a<r.initializer.length;++a)d.onnx.TensorProto.encode(r.initializer[a],i.uint32(42).fork()).ldelim();if(r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(82).string(r.docString),r.input!=null&&r.input.length)for(var a=0;a<r.input.length;++a)d.onnx.ValueInfoProto.encode(r.input[a],i.uint32(90).fork()).ldelim();if(r.output!=null&&r.output.length)for(var a=0;a<r.output.length;++a)d.onnx.ValueInfoProto.encode(r.output[a],i.uint32(98).fork()).ldelim();if(r.valueInfo!=null&&r.valueInfo.length)for(var a=0;a<r.valueInfo.length;++a)d.onnx.ValueInfoProto.encode(r.valueInfo[a],i.uint32(106).fork()).ldelim();if(r.quantizationAnnotation!=null&&r.quantizationAnnotation.length)for(var a=0;a<r.quantizationAnnotation.length;++a)d.onnx.TensorAnnotation.encode(r.quantizationAnnotation[a],i.uint32(114).fork()).ldelim();if(r.sparseInitializer!=null&&r.sparseInitializer.length)for(var a=0;a<r.sparseInitializer.length;++a)d.onnx.SparseTensorProto.encode(r.sparseInitializer[a],i.uint32(122).fork()).ldelim();return i},o.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},o.decode=function(r,i){r instanceof s||(r=s.create(r));for(var a=i===void 0?r.len:r.pos+i,c=new d.onnx.GraphProto;r.pos<a;){var h=r.uint32();switch(h>>>3){case 1:{c.node&&c.node.length||(c.node=[]),c.node.push(d.onnx.NodeProto.decode(r,r.uint32()));break}case 2:{c.name=r.string();break}case 5:{c.initializer&&c.initializer.length||(c.initializer=[]),c.initializer.push(d.onnx.TensorProto.decode(r,r.uint32()));break}case 15:{c.sparseInitializer&&c.sparseInitializer.length||(c.sparseInitializer=[]),c.sparseInitializer.push(d.onnx.SparseTensorProto.decode(r,r.uint32()));break}case 10:{c.docString=r.string();break}case 11:{c.input&&c.input.length||(c.input=[]),c.input.push(d.onnx.ValueInfoProto.decode(r,r.uint32()));break}case 12:{c.output&&c.output.length||(c.output=[]),c.output.push(d.onnx.ValueInfoProto.decode(r,r.uint32()));break}case 13:{c.valueInfo&&c.valueInfo.length||(c.valueInfo=[]),c.valueInfo.push(d.onnx.ValueInfoProto.decode(r,r.uint32()));break}case 14:{c.quantizationAnnotation&&c.quantizationAnnotation.length||(c.quantizationAnnotation=[]),c.quantizationAnnotation.push(d.onnx.TensorAnnotation.decode(r,r.uint32()));break}default:r.skipType(h&7);break}}return c},o.decodeDelimited=function(r){return r instanceof s||(r=new s(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.node!=null&&r.hasOwnProperty("node")){if(!Array.isArray(r.node))return"node: array expected";for(var i=0;i<r.node.length;++i){var a=d.onnx.NodeProto.verify(r.node[i]);if(a)return"node."+a}}if(r.name!=null&&r.hasOwnProperty("name")&&!u.isString(r.name))return"name: string expected";if(r.initializer!=null&&r.hasOwnProperty("initializer")){if(!Array.isArray(r.initializer))return"initializer: array expected";for(var i=0;i<r.initializer.length;++i){var a=d.onnx.TensorProto.verify(r.initializer[i]);if(a)return"initializer."+a}}if(r.sparseInitializer!=null&&r.hasOwnProperty("sparseInitializer")){if(!Array.isArray(r.sparseInitializer))return"sparseInitializer: array expected";for(var i=0;i<r.sparseInitializer.length;++i){var a=d.onnx.SparseTensorProto.verify(r.sparseInitializer[i]);if(a)return"sparseInitializer."+a}}if(r.docString!=null&&r.hasOwnProperty("docString")&&!u.isString(r.docString))return"docString: string expected";if(r.input!=null&&r.hasOwnProperty("input")){if(!Array.isArray(r.input))return"input: array expected";for(var i=0;i<r.input.length;++i){var a=d.onnx.ValueInfoProto.verify(r.input[i]);if(a)return"input."+a}}if(r.output!=null&&r.hasOwnProperty("output")){if(!Array.isArray(r.output))return"output: array expected";for(var i=0;i<r.output.length;++i){var a=d.onnx.ValueInfoProto.verify(r.output[i]);if(a)return"output."+a}}if(r.valueInfo!=null&&r.hasOwnProperty("valueInfo")){if(!Array.isArray(r.valueInfo))return"valueInfo: array expected";for(var i=0;i<r.valueInfo.length;++i){var a=d.onnx.ValueInfoProto.verify(r.valueInfo[i]);if(a)return"valueInfo."+a}}if(r.quantizationAnnotation!=null&&r.hasOwnProperty("quantizationAnnotation")){if(!Array.isArray(r.quantizationAnnotation))return"quantizationAnnotation: array expected";for(var i=0;i<r.quantizationAnnotation.length;++i){var a=d.onnx.TensorAnnotation.verify(r.quantizationAnnotation[i]);if(a)return"quantizationAnnotation."+a}}return null},o.fromObject=function(r){if(r instanceof d.onnx.GraphProto)return r;var i=new d.onnx.GraphProto;if(r.node){if(!Array.isArray(r.node))throw TypeError(".onnx.GraphProto.node: array expected");i.node=[];for(var a=0;a<r.node.length;++a){if(typeof r.node[a]!="object")throw TypeError(".onnx.GraphProto.node: object expected");i.node[a]=d.onnx.NodeProto.fromObject(r.node[a])}}if(r.name!=null&&(i.name=String(r.name)),r.initializer){if(!Array.isArray(r.initializer))throw TypeError(".onnx.GraphProto.initializer: array expected");i.initializer=[];for(var a=0;a<r.initializer.length;++a){if(typeof r.initializer[a]!="object")throw TypeError(".onnx.GraphProto.initializer: object expected");i.initializer[a]=d.onnx.TensorProto.fromObject(r.initializer[a])}}if(r.sparseInitializer){if(!Array.isArray(r.sparseInitializer))throw TypeError(".onnx.GraphProto.sparseInitializer: array expected");i.sparseInitializer=[];for(var a=0;a<r.sparseInitializer.length;++a){if(typeof r.sparseInitializer[a]!="object")throw TypeError(".onnx.GraphProto.sparseInitializer: object expected");i.sparseInitializer[a]=d.onnx.SparseTensorProto.fromObject(r.sparseInitializer[a])}}if(r.docString!=null&&(i.docString=String(r.docString)),r.input){if(!Array.isArray(r.input))throw TypeError(".onnx.GraphProto.input: array expected");i.input=[];for(var a=0;a<r.input.length;++a){if(typeof r.input[a]!="object")throw TypeError(".onnx.GraphProto.input: object expected");i.input[a]=d.onnx.ValueInfoProto.fromObject(r.input[a])}}if(r.output){if(!Array.isArray(r.output))throw TypeError(".onnx.GraphProto.output: array expected");i.output=[];for(var a=0;a<r.output.length;++a){if(typeof r.output[a]!="object")throw TypeError(".onnx.GraphProto.output: object expected");i.output[a]=d.onnx.ValueInfoProto.fromObject(r.output[a])}}if(r.valueInfo){if(!Array.isArray(r.valueInfo))throw TypeError(".onnx.GraphProto.valueInfo: array expected");i.valueInfo=[];for(var a=0;a<r.valueInfo.length;++a){if(typeof r.valueInfo[a]!="object")throw TypeError(".onnx.GraphProto.valueInfo: object expected");i.valueInfo[a]=d.onnx.ValueInfoProto.fromObject(r.valueInfo[a])}}if(r.quantizationAnnotation){if(!Array.isArray(r.quantizationAnnotation))throw TypeError(".onnx.GraphProto.quantizationAnnotation: array expected");i.quantizationAnnotation=[];for(var a=0;a<r.quantizationAnnotation.length;++a){if(typeof r.quantizationAnnotation[a]!="object")throw TypeError(".onnx.GraphProto.quantizationAnnotation: object expected");i.quantizationAnnotation[a]=d.onnx.TensorAnnotation.fromObject(r.quantizationAnnotation[a])}}return i},o.toObject=function(r,i){i||(i={});var a={};if((i.arrays||i.defaults)&&(a.node=[],a.initializer=[],a.input=[],a.output=[],a.valueInfo=[],a.quantizationAnnotation=[],a.sparseInitializer=[]),i.defaults&&(a.name="",a.docString=""),r.node&&r.node.length){a.node=[];for(var c=0;c<r.node.length;++c)a.node[c]=d.onnx.NodeProto.toObject(r.node[c],i)}if(r.name!=null&&r.hasOwnProperty("name")&&(a.name=r.name),r.initializer&&r.initializer.length){a.initializer=[];for(var c=0;c<r.initializer.length;++c)a.initializer[c]=d.onnx.TensorProto.toObject(r.initializer[c],i)}if(r.docString!=null&&r.hasOwnProperty("docString")&&(a.docString=r.docString),r.input&&r.input.length){a.input=[];for(var c=0;c<r.input.length;++c)a.input[c]=d.onnx.ValueInfoProto.toObject(r.input[c],i)}if(r.output&&r.output.length){a.output=[];for(var c=0;c<r.output.length;++c)a.output[c]=d.onnx.ValueInfoProto.toObject(r.output[c],i)}if(r.valueInfo&&r.valueInfo.length){a.valueInfo=[];for(var c=0;c<r.valueInfo.length;++c)a.valueInfo[c]=d.onnx.ValueInfoProto.toObject(r.valueInfo[c],i)}if(r.quantizationAnnotation&&r.quantizationAnnotation.length){a.quantizationAnnotation=[];for(var c=0;c<r.quantizationAnnotation.length;++c)a.quantizationAnnotation[c]=d.onnx.TensorAnnotation.toObject(r.quantizationAnnotation[c],i)}if(r.sparseInitializer&&r.sparseInitializer.length){a.sparseInitializer=[];for(var c=0;c<r.sparseInitializer.length;++c)a.sparseInitializer[c]=d.onnx.SparseTensorProto.toObject(r.sparseInitializer[c],i)}return a},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.GraphProto"},o})(),p.TensorProto=(function(){function o(r){if(this.dims=[],this.floatData=[],this.int32Data=[],this.stringData=[],this.int64Data=[],this.externalData=[],this.doubleData=[],this.uint64Data=[],r)for(var i=Object.keys(r),a=0;a<i.length;++a)r[i[a]]!=null&&(this[i[a]]=r[i[a]])}return o.prototype.dims=u.emptyArray,o.prototype.dataType=0,o.prototype.segment=null,o.prototype.floatData=u.emptyArray,o.prototype.int32Data=u.emptyArray,o.prototype.stringData=u.emptyArray,o.prototype.int64Data=u.emptyArray,o.prototype.name="",o.prototype.docString="",o.prototype.rawData=u.newBuffer([]),o.prototype.externalData=u.emptyArray,o.prototype.dataLocation=0,o.prototype.doubleData=u.emptyArray,o.prototype.uint64Data=u.emptyArray,o.create=function(r){return new o(r)},o.encode=function(r,i){if(i||(i=l.create()),r.dims!=null&&r.dims.length){i.uint32(10).fork();for(var a=0;a<r.dims.length;++a)i.int64(r.dims[a]);i.ldelim()}if(r.dataType!=null&&Object.hasOwnProperty.call(r,"dataType")&&i.uint32(16).int32(r.dataType),r.segment!=null&&Object.hasOwnProperty.call(r,"segment")&&d.onnx.TensorProto.Segment.encode(r.segment,i.uint32(26).fork()).ldelim(),r.floatData!=null&&r.floatData.length){i.uint32(34).fork();for(var a=0;a<r.floatData.length;++a)i.float(r.floatData[a]);i.ldelim()}if(r.int32Data!=null&&r.int32Data.length){i.uint32(42).fork();for(var a=0;a<r.int32Data.length;++a)i.int32(r.int32Data[a]);i.ldelim()}if(r.stringData!=null&&r.stringData.length)for(var a=0;a<r.stringData.length;++a)i.uint32(50).bytes(r.stringData[a]);if(r.int64Data!=null&&r.int64Data.length){i.uint32(58).fork();for(var a=0;a<r.int64Data.length;++a)i.int64(r.int64Data[a]);i.ldelim()}if(r.name!=null&&Object.hasOwnProperty.call(r,"name")&&i.uint32(66).string(r.name),r.rawData!=null&&Object.hasOwnProperty.call(r,"rawData")&&i.uint32(74).bytes(r.rawData),r.doubleData!=null&&r.doubleData.length){i.uint32(82).fork();for(var a=0;a<r.doubleData.length;++a)i.double(r.doubleData[a]);i.ldelim()}if(r.uint64Data!=null&&r.uint64Data.length){i.uint32(90).fork();for(var a=0;a<r.uint64Data.length;++a)i.uint64(r.uint64Data[a]);i.ldelim()}if(r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(98).string(r.docString),r.externalData!=null&&r.externalData.length)for(var a=0;a<r.externalData.length;++a)d.onnx.StringStringEntryProto.encode(r.externalData[a],i.uint32(106).fork()).ldelim();return r.dataLocation!=null&&Object.hasOwnProperty.call(r,"dataLocation")&&i.uint32(112).int32(r.dataLocation),i},o.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},o.decode=function(r,i){r instanceof s||(r=s.create(r));for(var a=i===void 0?r.len:r.pos+i,c=new d.onnx.TensorProto;r.pos<a;){var h=r.uint32();switch(h>>>3){case 1:{if(c.dims&&c.dims.length||(c.dims=[]),(h&7)===2)for(var f=r.uint32()+r.pos;r.pos<f;)c.dims.push(r.int64());else c.dims.push(r.int64());break}case 2:{c.dataType=r.int32();break}case 3:{c.segment=d.onnx.TensorProto.Segment.decode(r,r.uint32());break}case 4:{if(c.floatData&&c.floatData.length||(c.floatData=[]),(h&7)===2)for(var f=r.uint32()+r.pos;r.pos<f;)c.floatData.push(r.float());else c.floatData.push(r.float());break}case 5:{if(c.int32Data&&c.int32Data.length||(c.int32Data=[]),(h&7)===2)for(var f=r.uint32()+r.pos;r.pos<f;)c.int32Data.push(r.int32());else c.int32Data.push(r.int32());break}case 6:{c.stringData&&c.stringData.length||(c.stringData=[]),c.stringData.push(r.bytes());break}case 7:{if(c.int64Data&&c.int64Data.length||(c.int64Data=[]),(h&7)===2)for(var f=r.uint32()+r.pos;r.pos<f;)c.int64Data.push(r.int64());else c.int64Data.push(r.int64());break}case 8:{c.name=r.string();break}case 12:{c.docString=r.string();break}case 9:{c.rawData=r.bytes();break}case 13:{c.externalData&&c.externalData.length||(c.externalData=[]),c.externalData.push(d.onnx.StringStringEntryProto.decode(r,r.uint32()));break}case 14:{c.dataLocation=r.int32();break}case 10:{if(c.doubleData&&c.doubleData.length||(c.doubleData=[]),(h&7)===2)for(var f=r.uint32()+r.pos;r.pos<f;)c.doubleData.push(r.double());else c.doubleData.push(r.double());break}case 11:{if(c.uint64Data&&c.uint64Data.length||(c.uint64Data=[]),(h&7)===2)for(var f=r.uint32()+r.pos;r.pos<f;)c.uint64Data.push(r.uint64());else c.uint64Data.push(r.uint64());break}default:r.skipType(h&7);break}}return c},o.decodeDelimited=function(r){return r instanceof s||(r=new s(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.dims!=null&&r.hasOwnProperty("dims")){if(!Array.isArray(r.dims))return"dims: array expected";for(var i=0;i<r.dims.length;++i)if(!u.isInteger(r.dims[i])&&!(r.dims[i]&&u.isInteger(r.dims[i].low)&&u.isInteger(r.dims[i].high)))return"dims: integer|Long[] expected"}if(r.dataType!=null&&r.hasOwnProperty("dataType")&&!u.isInteger(r.dataType))return"dataType: integer expected";if(r.segment!=null&&r.hasOwnProperty("segment")){var a=d.onnx.TensorProto.Segment.verify(r.segment);if(a)return"segment."+a}if(r.floatData!=null&&r.hasOwnProperty("floatData")){if(!Array.isArray(r.floatData))return"floatData: array expected";for(var i=0;i<r.floatData.length;++i)if(typeof r.floatData[i]!="number")return"floatData: number[] expected"}if(r.int32Data!=null&&r.hasOwnProperty("int32Data")){if(!Array.isArray(r.int32Data))return"int32Data: array expected";for(var i=0;i<r.int32Data.length;++i)if(!u.isInteger(r.int32Data[i]))return"int32Data: integer[] expected"}if(r.stringData!=null&&r.hasOwnProperty("stringData")){if(!Array.isArray(r.stringData))return"stringData: array expected";for(var i=0;i<r.stringData.length;++i)if(!(r.stringData[i]&&typeof r.stringData[i].length=="number"||u.isString(r.stringData[i])))return"stringData: buffer[] expected"}if(r.int64Data!=null&&r.hasOwnProperty("int64Data")){if(!Array.isArray(r.int64Data))return"int64Data: array expected";for(var i=0;i<r.int64Data.length;++i)if(!u.isInteger(r.int64Data[i])&&!(r.int64Data[i]&&u.isInteger(r.int64Data[i].low)&&u.isInteger(r.int64Data[i].high)))return"int64Data: integer|Long[] expected"}if(r.name!=null&&r.hasOwnProperty("name")&&!u.isString(r.name))return"name: string expected";if(r.docString!=null&&r.hasOwnProperty("docString")&&!u.isString(r.docString))return"docString: string expected";if(r.rawData!=null&&r.hasOwnProperty("rawData")&&!(r.rawData&&typeof r.rawData.length=="number"||u.isString(r.rawData)))return"rawData: buffer expected";if(r.externalData!=null&&r.hasOwnProperty("externalData")){if(!Array.isArray(r.externalData))return"externalData: array expected";for(var i=0;i<r.externalData.length;++i){var a=d.onnx.StringStringEntryProto.verify(r.externalData[i]);if(a)return"externalData."+a}}if(r.dataLocation!=null&&r.hasOwnProperty("dataLocation"))switch(r.dataLocation){default:return"dataLocation: enum value expected";case 0:case 1:break}if(r.doubleData!=null&&r.hasOwnProperty("doubleData")){if(!Array.isArray(r.doubleData))return"doubleData: array expected";for(var i=0;i<r.doubleData.length;++i)if(typeof r.doubleData[i]!="number")return"doubleData: number[] expected"}if(r.uint64Data!=null&&r.hasOwnProperty("uint64Data")){if(!Array.isArray(r.uint64Data))return"uint64Data: array expected";for(var i=0;i<r.uint64Data.length;++i)if(!u.isInteger(r.uint64Data[i])&&!(r.uint64Data[i]&&u.isInteger(r.uint64Data[i].low)&&u.isInteger(r.uint64Data[i].high)))return"uint64Data: integer|Long[] expected"}return null},o.fromObject=function(r){if(r instanceof d.onnx.TensorProto)return r;var i=new d.onnx.TensorProto;if(r.dims){if(!Array.isArray(r.dims))throw TypeError(".onnx.TensorProto.dims: array expected");i.dims=[];for(var a=0;a<r.dims.length;++a)u.Long?(i.dims[a]=u.Long.fromValue(r.dims[a])).unsigned=!1:typeof r.dims[a]=="string"?i.dims[a]=parseInt(r.dims[a],10):typeof r.dims[a]=="number"?i.dims[a]=r.dims[a]:typeof r.dims[a]=="object"&&(i.dims[a]=new u.LongBits(r.dims[a].low>>>0,r.dims[a].high>>>0).toNumber())}if(r.dataType!=null&&(i.dataType=r.dataType|0),r.segment!=null){if(typeof r.segment!="object")throw TypeError(".onnx.TensorProto.segment: object expected");i.segment=d.onnx.TensorProto.Segment.fromObject(r.segment)}if(r.floatData){if(!Array.isArray(r.floatData))throw TypeError(".onnx.TensorProto.floatData: array expected");i.floatData=[];for(var a=0;a<r.floatData.length;++a)i.floatData[a]=Number(r.floatData[a])}if(r.int32Data){if(!Array.isArray(r.int32Data))throw TypeError(".onnx.TensorProto.int32Data: array expected");i.int32Data=[];for(var a=0;a<r.int32Data.length;++a)i.int32Data[a]=r.int32Data[a]|0}if(r.stringData){if(!Array.isArray(r.stringData))throw TypeError(".onnx.TensorProto.stringData: array expected");i.stringData=[];for(var a=0;a<r.stringData.length;++a)typeof r.stringData[a]=="string"?u.base64.decode(r.stringData[a],i.stringData[a]=u.newBuffer(u.base64.length(r.stringData[a])),0):r.stringData[a].length>=0&&(i.stringData[a]=r.stringData[a])}if(r.int64Data){if(!Array.isArray(r.int64Data))throw TypeError(".onnx.TensorProto.int64Data: array expected");i.int64Data=[];for(var a=0;a<r.int64Data.length;++a)u.Long?(i.int64Data[a]=u.Long.fromValue(r.int64Data[a])).unsigned=!1:typeof r.int64Data[a]=="string"?i.int64Data[a]=parseInt(r.int64Data[a],10):typeof r.int64Data[a]=="number"?i.int64Data[a]=r.int64Data[a]:typeof r.int64Data[a]=="object"&&(i.int64Data[a]=new u.LongBits(r.int64Data[a].low>>>0,r.int64Data[a].high>>>0).toNumber())}if(r.name!=null&&(i.name=String(r.name)),r.docString!=null&&(i.docString=String(r.docString)),r.rawData!=null&&(typeof r.rawData=="string"?u.base64.decode(r.rawData,i.rawData=u.newBuffer(u.base64.length(r.rawData)),0):r.rawData.length>=0&&(i.rawData=r.rawData)),r.externalData){if(!Array.isArray(r.externalData))throw TypeError(".onnx.TensorProto.externalData: array expected");i.externalData=[];for(var a=0;a<r.externalData.length;++a){if(typeof r.externalData[a]!="object")throw TypeError(".onnx.TensorProto.externalData: object expected");i.externalData[a]=d.onnx.StringStringEntryProto.fromObject(r.externalData[a])}}switch(r.dataLocation){default:if(typeof r.dataLocation=="number"){i.dataLocation=r.dataLocation;break}break;case"DEFAULT":case 0:i.dataLocation=0;break;case"EXTERNAL":case 1:i.dataLocation=1;break}if(r.doubleData){if(!Array.isArray(r.doubleData))throw TypeError(".onnx.TensorProto.doubleData: array expected");i.doubleData=[];for(var a=0;a<r.doubleData.length;++a)i.doubleData[a]=Number(r.doubleData[a])}if(r.uint64Data){if(!Array.isArray(r.uint64Data))throw TypeError(".onnx.TensorProto.uint64Data: array expected");i.uint64Data=[];for(var a=0;a<r.uint64Data.length;++a)u.Long?(i.uint64Data[a]=u.Long.fromValue(r.uint64Data[a])).unsigned=!0:typeof r.uint64Data[a]=="string"?i.uint64Data[a]=parseInt(r.uint64Data[a],10):typeof r.uint64Data[a]=="number"?i.uint64Data[a]=r.uint64Data[a]:typeof r.uint64Data[a]=="object"&&(i.uint64Data[a]=new u.LongBits(r.uint64Data[a].low>>>0,r.uint64Data[a].high>>>0).toNumber(!0))}return i},o.toObject=function(r,i){i||(i={});var a={};if((i.arrays||i.defaults)&&(a.dims=[],a.floatData=[],a.int32Data=[],a.stringData=[],a.int64Data=[],a.doubleData=[],a.uint64Data=[],a.externalData=[]),i.defaults&&(a.dataType=0,a.segment=null,a.name="",i.bytes===String?a.rawData="":(a.rawData=[],i.bytes!==Array&&(a.rawData=u.newBuffer(a.rawData))),a.docString="",a.dataLocation=i.enums===String?"DEFAULT":0),r.dims&&r.dims.length){a.dims=[];for(var c=0;c<r.dims.length;++c)typeof r.dims[c]=="number"?a.dims[c]=i.longs===String?String(r.dims[c]):r.dims[c]:a.dims[c]=i.longs===String?u.Long.prototype.toString.call(r.dims[c]):i.longs===Number?new u.LongBits(r.dims[c].low>>>0,r.dims[c].high>>>0).toNumber():r.dims[c]}if(r.dataType!=null&&r.hasOwnProperty("dataType")&&(a.dataType=r.dataType),r.segment!=null&&r.hasOwnProperty("segment")&&(a.segment=d.onnx.TensorProto.Segment.toObject(r.segment,i)),r.floatData&&r.floatData.length){a.floatData=[];for(var c=0;c<r.floatData.length;++c)a.floatData[c]=i.json&&!isFinite(r.floatData[c])?String(r.floatData[c]):r.floatData[c]}if(r.int32Data&&r.int32Data.length){a.int32Data=[];for(var c=0;c<r.int32Data.length;++c)a.int32Data[c]=r.int32Data[c]}if(r.stringData&&r.stringData.length){a.stringData=[];for(var c=0;c<r.stringData.length;++c)a.stringData[c]=i.bytes===String?u.base64.encode(r.stringData[c],0,r.stringData[c].length):i.bytes===Array?Array.prototype.slice.call(r.stringData[c]):r.stringData[c]}if(r.int64Data&&r.int64Data.length){a.int64Data=[];for(var c=0;c<r.int64Data.length;++c)typeof r.int64Data[c]=="number"?a.int64Data[c]=i.longs===String?String(r.int64Data[c]):r.int64Data[c]:a.int64Data[c]=i.longs===String?u.Long.prototype.toString.call(r.int64Data[c]):i.longs===Number?new u.LongBits(r.int64Data[c].low>>>0,r.int64Data[c].high>>>0).toNumber():r.int64Data[c]}if(r.name!=null&&r.hasOwnProperty("name")&&(a.name=r.name),r.rawData!=null&&r.hasOwnProperty("rawData")&&(a.rawData=i.bytes===String?u.base64.encode(r.rawData,0,r.rawData.length):i.bytes===Array?Array.prototype.slice.call(r.rawData):r.rawData),r.doubleData&&r.doubleData.length){a.doubleData=[];for(var c=0;c<r.doubleData.length;++c)a.doubleData[c]=i.json&&!isFinite(r.doubleData[c])?String(r.doubleData[c]):r.doubleData[c]}if(r.uint64Data&&r.uint64Data.length){a.uint64Data=[];for(var c=0;c<r.uint64Data.length;++c)typeof r.uint64Data[c]=="number"?a.uint64Data[c]=i.longs===String?String(r.uint64Data[c]):r.uint64Data[c]:a.uint64Data[c]=i.longs===String?u.Long.prototype.toString.call(r.uint64Data[c]):i.longs===Number?new u.LongBits(r.uint64Data[c].low>>>0,r.uint64Data[c].high>>>0).toNumber(!0):r.uint64Data[c]}if(r.docString!=null&&r.hasOwnProperty("docString")&&(a.docString=r.docString),r.externalData&&r.externalData.length){a.externalData=[];for(var c=0;c<r.externalData.length;++c)a.externalData[c]=d.onnx.StringStringEntryProto.toObject(r.externalData[c],i)}return r.dataLocation!=null&&r.hasOwnProperty("dataLocation")&&(a.dataLocation=i.enums===String?d.onnx.TensorProto.DataLocation[r.dataLocation]===void 0?r.dataLocation:d.onnx.TensorProto.DataLocation[r.dataLocation]:r.dataLocation),a},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.TensorProto"},o.DataType=(function(){var r={},i=Object.create(r);return i[r[0]="UNDEFINED"]=0,i[r[1]="FLOAT"]=1,i[r[2]="UINT8"]=2,i[r[3]="INT8"]=3,i[r[4]="UINT16"]=4,i[r[5]="INT16"]=5,i[r[6]="INT32"]=6,i[r[7]="INT64"]=7,i[r[8]="STRING"]=8,i[r[9]="BOOL"]=9,i[r[10]="FLOAT16"]=10,i[r[11]="DOUBLE"]=11,i[r[12]="UINT32"]=12,i[r[13]="UINT64"]=13,i[r[14]="COMPLEX64"]=14,i[r[15]="COMPLEX128"]=15,i[r[16]="BFLOAT16"]=16,i[r[17]="FLOAT8E4M3FN"]=17,i[r[18]="FLOAT8E4M3FNUZ"]=18,i[r[19]="FLOAT8E5M2"]=19,i[r[20]="FLOAT8E5M2FNUZ"]=20,i})(),o.Segment=(function(){function r(i){if(i)for(var a=Object.keys(i),c=0;c<a.length;++c)i[a[c]]!=null&&(this[a[c]]=i[a[c]])}return r.prototype.begin=u.Long?u.Long.fromBits(0,0,!1):0,r.prototype.end=u.Long?u.Long.fromBits(0,0,!1):0,r.create=function(i){return new r(i)},r.encode=function(i,a){return a||(a=l.create()),i.begin!=null&&Object.hasOwnProperty.call(i,"begin")&&a.uint32(8).int64(i.begin),i.end!=null&&Object.hasOwnProperty.call(i,"end")&&a.uint32(16).int64(i.end),a},r.encodeDelimited=function(i,a){return this.encode(i,a).ldelim()},r.decode=function(i,a){i instanceof s||(i=s.create(i));for(var c=a===void 0?i.len:i.pos+a,h=new d.onnx.TensorProto.Segment;i.pos<c;){var f=i.uint32();switch(f>>>3){case 1:{h.begin=i.int64();break}case 2:{h.end=i.int64();break}default:i.skipType(f&7);break}}return h},r.decodeDelimited=function(i){return i instanceof s||(i=new s(i)),this.decode(i,i.uint32())},r.verify=function(i){return typeof i!="object"||i===null?"object expected":i.begin!=null&&i.hasOwnProperty("begin")&&!u.isInteger(i.begin)&&!(i.begin&&u.isInteger(i.begin.low)&&u.isInteger(i.begin.high))?"begin: integer|Long expected":i.end!=null&&i.hasOwnProperty("end")&&!u.isInteger(i.end)&&!(i.end&&u.isInteger(i.end.low)&&u.isInteger(i.end.high))?"end: integer|Long expected":null},r.fromObject=function(i){if(i instanceof d.onnx.TensorProto.Segment)return i;var a=new d.onnx.TensorProto.Segment;return i.begin!=null&&(u.Long?(a.begin=u.Long.fromValue(i.begin)).unsigned=!1:typeof i.begin=="string"?a.begin=parseInt(i.begin,10):typeof i.begin=="number"?a.begin=i.begin:typeof i.begin=="object"&&(a.begin=new u.LongBits(i.begin.low>>>0,i.begin.high>>>0).toNumber())),i.end!=null&&(u.Long?(a.end=u.Long.fromValue(i.end)).unsigned=!1:typeof i.end=="string"?a.end=parseInt(i.end,10):typeof i.end=="number"?a.end=i.end:typeof i.end=="object"&&(a.end=new u.LongBits(i.end.low>>>0,i.end.high>>>0).toNumber())),a},r.toObject=function(i,a){a||(a={});var c={};if(a.defaults){if(u.Long){var h=new u.Long(0,0,!1);c.begin=a.longs===String?h.toString():a.longs===Number?h.toNumber():h}else c.begin=a.longs===String?"0":0;if(u.Long){var h=new u.Long(0,0,!1);c.end=a.longs===String?h.toString():a.longs===Number?h.toNumber():h}else c.end=a.longs===String?"0":0}return i.begin!=null&&i.hasOwnProperty("begin")&&(typeof i.begin=="number"?c.begin=a.longs===String?String(i.begin):i.begin:c.begin=a.longs===String?u.Long.prototype.toString.call(i.begin):a.longs===Number?new u.LongBits(i.begin.low>>>0,i.begin.high>>>0).toNumber():i.begin),i.end!=null&&i.hasOwnProperty("end")&&(typeof i.end=="number"?c.end=a.longs===String?String(i.end):i.end:c.end=a.longs===String?u.Long.prototype.toString.call(i.end):a.longs===Number?new u.LongBits(i.end.low>>>0,i.end.high>>>0).toNumber():i.end),c},r.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},r.getTypeUrl=function(i){return i===void 0&&(i="type.googleapis.com"),i+"/onnx.TensorProto.Segment"},r})(),o.DataLocation=(function(){var r={},i=Object.create(r);return i[r[0]="DEFAULT"]=0,i[r[1]="EXTERNAL"]=1,i})(),o})(),p.SparseTensorProto=(function(){function o(r){if(this.dims=[],r)for(var i=Object.keys(r),a=0;a<i.length;++a)r[i[a]]!=null&&(this[i[a]]=r[i[a]])}return o.prototype.values=null,o.prototype.indices=null,o.prototype.dims=u.emptyArray,o.create=function(r){return new o(r)},o.encode=function(r,i){if(i||(i=l.create()),r.values!=null&&Object.hasOwnProperty.call(r,"values")&&d.onnx.TensorProto.encode(r.values,i.uint32(10).fork()).ldelim(),r.indices!=null&&Object.hasOwnProperty.call(r,"indices")&&d.onnx.TensorProto.encode(r.indices,i.uint32(18).fork()).ldelim(),r.dims!=null&&r.dims.length){i.uint32(26).fork();for(var a=0;a<r.dims.length;++a)i.int64(r.dims[a]);i.ldelim()}return i},o.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},o.decode=function(r,i){r instanceof s||(r=s.create(r));for(var a=i===void 0?r.len:r.pos+i,c=new d.onnx.SparseTensorProto;r.pos<a;){var h=r.uint32();switch(h>>>3){case 1:{c.values=d.onnx.TensorProto.decode(r,r.uint32());break}case 2:{c.indices=d.onnx.TensorProto.decode(r,r.uint32());break}case 3:{if(c.dims&&c.dims.length||(c.dims=[]),(h&7)===2)for(var f=r.uint32()+r.pos;r.pos<f;)c.dims.push(r.int64());else c.dims.push(r.int64());break}default:r.skipType(h&7);break}}return c},o.decodeDelimited=function(r){return r instanceof s||(r=new s(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.values!=null&&r.hasOwnProperty("values")){var i=d.onnx.TensorProto.verify(r.values);if(i)return"values."+i}if(r.indices!=null&&r.hasOwnProperty("indices")){var i=d.onnx.TensorProto.verify(r.indices);if(i)return"indices."+i}if(r.dims!=null&&r.hasOwnProperty("dims")){if(!Array.isArray(r.dims))return"dims: array expected";for(var a=0;a<r.dims.length;++a)if(!u.isInteger(r.dims[a])&&!(r.dims[a]&&u.isInteger(r.dims[a].low)&&u.isInteger(r.dims[a].high)))return"dims: integer|Long[] expected"}return null},o.fromObject=function(r){if(r instanceof d.onnx.SparseTensorProto)return r;var i=new d.onnx.SparseTensorProto;if(r.values!=null){if(typeof r.values!="object")throw TypeError(".onnx.SparseTensorProto.values: object expected");i.values=d.onnx.TensorProto.fromObject(r.values)}if(r.indices!=null){if(typeof r.indices!="object")throw TypeError(".onnx.SparseTensorProto.indices: object expected");i.indices=d.onnx.TensorProto.fromObject(r.indices)}if(r.dims){if(!Array.isArray(r.dims))throw TypeError(".onnx.SparseTensorProto.dims: array expected");i.dims=[];for(var a=0;a<r.dims.length;++a)u.Long?(i.dims[a]=u.Long.fromValue(r.dims[a])).unsigned=!1:typeof r.dims[a]=="string"?i.dims[a]=parseInt(r.dims[a],10):typeof r.dims[a]=="number"?i.dims[a]=r.dims[a]:typeof r.dims[a]=="object"&&(i.dims[a]=new u.LongBits(r.dims[a].low>>>0,r.dims[a].high>>>0).toNumber())}return i},o.toObject=function(r,i){i||(i={});var a={};if((i.arrays||i.defaults)&&(a.dims=[]),i.defaults&&(a.values=null,a.indices=null),r.values!=null&&r.hasOwnProperty("values")&&(a.values=d.onnx.TensorProto.toObject(r.values,i)),r.indices!=null&&r.hasOwnProperty("indices")&&(a.indices=d.onnx.TensorProto.toObject(r.indices,i)),r.dims&&r.dims.length){a.dims=[];for(var c=0;c<r.dims.length;++c)typeof r.dims[c]=="number"?a.dims[c]=i.longs===String?String(r.dims[c]):r.dims[c]:a.dims[c]=i.longs===String?u.Long.prototype.toString.call(r.dims[c]):i.longs===Number?new u.LongBits(r.dims[c].low>>>0,r.dims[c].high>>>0).toNumber():r.dims[c]}return a},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.SparseTensorProto"},o})(),p.TensorShapeProto=(function(){function o(r){if(this.dim=[],r)for(var i=Object.keys(r),a=0;a<i.length;++a)r[i[a]]!=null&&(this[i[a]]=r[i[a]])}return o.prototype.dim=u.emptyArray,o.create=function(r){return new o(r)},o.encode=function(r,i){if(i||(i=l.create()),r.dim!=null&&r.dim.length)for(var a=0;a<r.dim.length;++a)d.onnx.TensorShapeProto.Dimension.encode(r.dim[a],i.uint32(10).fork()).ldelim();return i},o.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},o.decode=function(r,i){r instanceof s||(r=s.create(r));for(var a=i===void 0?r.len:r.pos+i,c=new d.onnx.TensorShapeProto;r.pos<a;){var h=r.uint32();h>>>3===1?(c.dim&&c.dim.length||(c.dim=[]),c.dim.push(d.onnx.TensorShapeProto.Dimension.decode(r,r.uint32()))):r.skipType(h&7)}return c},o.decodeDelimited=function(r){return r instanceof s||(r=new s(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.dim!=null&&r.hasOwnProperty("dim")){if(!Array.isArray(r.dim))return"dim: array expected";for(var i=0;i<r.dim.length;++i){var a=d.onnx.TensorShapeProto.Dimension.verify(r.dim[i]);if(a)return"dim."+a}}return null},o.fromObject=function(r){if(r instanceof d.onnx.TensorShapeProto)return r;var i=new d.onnx.TensorShapeProto;if(r.dim){if(!Array.isArray(r.dim))throw TypeError(".onnx.TensorShapeProto.dim: array expected");i.dim=[];for(var a=0;a<r.dim.length;++a){if(typeof r.dim[a]!="object")throw TypeError(".onnx.TensorShapeProto.dim: object expected");i.dim[a]=d.onnx.TensorShapeProto.Dimension.fromObject(r.dim[a])}}return i},o.toObject=function(r,i){i||(i={});var a={};if((i.arrays||i.defaults)&&(a.dim=[]),r.dim&&r.dim.length){a.dim=[];for(var c=0;c<r.dim.length;++c)a.dim[c]=d.onnx.TensorShapeProto.Dimension.toObject(r.dim[c],i)}return a},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.TensorShapeProto"},o.Dimension=(function(){function r(a){if(a)for(var c=Object.keys(a),h=0;h<c.length;++h)a[c[h]]!=null&&(this[c[h]]=a[c[h]])}r.prototype.dimValue=null,r.prototype.dimParam=null,r.prototype.denotation="";var i;return Object.defineProperty(r.prototype,"value",{get:u.oneOfGetter(i=["dimValue","dimParam"]),set:u.oneOfSetter(i)}),r.create=function(a){return new r(a)},r.encode=function(a,c){return c||(c=l.create()),a.dimValue!=null&&Object.hasOwnProperty.call(a,"dimValue")&&c.uint32(8).int64(a.dimValue),a.dimParam!=null&&Object.hasOwnProperty.call(a,"dimParam")&&c.uint32(18).string(a.dimParam),a.denotation!=null&&Object.hasOwnProperty.call(a,"denotation")&&c.uint32(26).string(a.denotation),c},r.encodeDelimited=function(a,c){return this.encode(a,c).ldelim()},r.decode=function(a,c){a instanceof s||(a=s.create(a));for(var h=c===void 0?a.len:a.pos+c,f=new d.onnx.TensorShapeProto.Dimension;a.pos<h;){var g=a.uint32();switch(g>>>3){case 1:{f.dimValue=a.int64();break}case 2:{f.dimParam=a.string();break}case 3:{f.denotation=a.string();break}default:a.skipType(g&7);break}}return f},r.decodeDelimited=function(a){return a instanceof s||(a=new s(a)),this.decode(a,a.uint32())},r.verify=function(a){if(typeof a!="object"||a===null)return"object expected";var c={};if(a.dimValue!=null&&a.hasOwnProperty("dimValue")&&(c.value=1,!u.isInteger(a.dimValue)&&!(a.dimValue&&u.isInteger(a.dimValue.low)&&u.isInteger(a.dimValue.high))))return"dimValue: integer|Long expected";if(a.dimParam!=null&&a.hasOwnProperty("dimParam")){if(c.value===1)return"value: multiple values";if(c.value=1,!u.isString(a.dimParam))return"dimParam: string expected"}return a.denotation!=null&&a.hasOwnProperty("denotation")&&!u.isString(a.denotation)?"denotation: string expected":null},r.fromObject=function(a){if(a instanceof d.onnx.TensorShapeProto.Dimension)return a;var c=new d.onnx.TensorShapeProto.Dimension;return a.dimValue!=null&&(u.Long?(c.dimValue=u.Long.fromValue(a.dimValue)).unsigned=!1:typeof a.dimValue=="string"?c.dimValue=parseInt(a.dimValue,10):typeof a.dimValue=="number"?c.dimValue=a.dimValue:typeof a.dimValue=="object"&&(c.dimValue=new u.LongBits(a.dimValue.low>>>0,a.dimValue.high>>>0).toNumber())),a.dimParam!=null&&(c.dimParam=String(a.dimParam)),a.denotation!=null&&(c.denotation=String(a.denotation)),c},r.toObject=function(a,c){c||(c={});var h={};return c.defaults&&(h.denotation=""),a.dimValue!=null&&a.hasOwnProperty("dimValue")&&(typeof a.dimValue=="number"?h.dimValue=c.longs===String?String(a.dimValue):a.dimValue:h.dimValue=c.longs===String?u.Long.prototype.toString.call(a.dimValue):c.longs===Number?new u.LongBits(a.dimValue.low>>>0,a.dimValue.high>>>0).toNumber():a.dimValue,c.oneofs&&(h.value="dimValue")),a.dimParam!=null&&a.hasOwnProperty("dimParam")&&(h.dimParam=a.dimParam,c.oneofs&&(h.value="dimParam")),a.denotation!=null&&a.hasOwnProperty("denotation")&&(h.denotation=a.denotation),h},r.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},r.getTypeUrl=function(a){return a===void 0&&(a="type.googleapis.com"),a+"/onnx.TensorShapeProto.Dimension"},r})(),o})(),p.TypeProto=(function(){function o(i){if(i)for(var a=Object.keys(i),c=0;c<a.length;++c)i[a[c]]!=null&&(this[a[c]]=i[a[c]])}o.prototype.tensorType=null,o.prototype.sequenceType=null,o.prototype.mapType=null,o.prototype.optionalType=null,o.prototype.sparseTensorType=null,o.prototype.denotation="";var r;return Object.defineProperty(o.prototype,"value",{get:u.oneOfGetter(r=["tensorType","sequenceType","mapType","optionalType","sparseTensorType"]),set:u.oneOfSetter(r)}),o.create=function(i){return new o(i)},o.encode=function(i,a){return a||(a=l.create()),i.tensorType!=null&&Object.hasOwnProperty.call(i,"tensorType")&&d.onnx.TypeProto.Tensor.encode(i.tensorType,a.uint32(10).fork()).ldelim(),i.sequenceType!=null&&Object.hasOwnProperty.call(i,"sequenceType")&&d.onnx.TypeProto.Sequence.encode(i.sequenceType,a.uint32(34).fork()).ldelim(),i.mapType!=null&&Object.hasOwnProperty.call(i,"mapType")&&d.onnx.TypeProto.Map.encode(i.mapType,a.uint32(42).fork()).ldelim(),i.denotation!=null&&Object.hasOwnProperty.call(i,"denotation")&&a.uint32(50).string(i.denotation),i.sparseTensorType!=null&&Object.hasOwnProperty.call(i,"sparseTensorType")&&d.onnx.TypeProto.SparseTensor.encode(i.sparseTensorType,a.uint32(66).fork()).ldelim(),i.optionalType!=null&&Object.hasOwnProperty.call(i,"optionalType")&&d.onnx.TypeProto.Optional.encode(i.optionalType,a.uint32(74).fork()).ldelim(),a},o.encodeDelimited=function(i,a){return this.encode(i,a).ldelim()},o.decode=function(i,a){i instanceof s||(i=s.create(i));for(var c=a===void 0?i.len:i.pos+a,h=new d.onnx.TypeProto;i.pos<c;){var f=i.uint32();switch(f>>>3){case 1:{h.tensorType=d.onnx.TypeProto.Tensor.decode(i,i.uint32());break}case 4:{h.sequenceType=d.onnx.TypeProto.Sequence.decode(i,i.uint32());break}case 5:{h.mapType=d.onnx.TypeProto.Map.decode(i,i.uint32());break}case 9:{h.optionalType=d.onnx.TypeProto.Optional.decode(i,i.uint32());break}case 8:{h.sparseTensorType=d.onnx.TypeProto.SparseTensor.decode(i,i.uint32());break}case 6:{h.denotation=i.string();break}default:i.skipType(f&7);break}}return h},o.decodeDelimited=function(i){return i instanceof s||(i=new s(i)),this.decode(i,i.uint32())},o.verify=function(i){if(typeof i!="object"||i===null)return"object expected";var a={};if(i.tensorType!=null&&i.hasOwnProperty("tensorType")){a.value=1;{var c=d.onnx.TypeProto.Tensor.verify(i.tensorType);if(c)return"tensorType."+c}}if(i.sequenceType!=null&&i.hasOwnProperty("sequenceType")){if(a.value===1)return"value: multiple values";a.value=1;{var c=d.onnx.TypeProto.Sequence.verify(i.sequenceType);if(c)return"sequenceType."+c}}if(i.mapType!=null&&i.hasOwnProperty("mapType")){if(a.value===1)return"value: multiple values";a.value=1;{var c=d.onnx.TypeProto.Map.verify(i.mapType);if(c)return"mapType."+c}}if(i.optionalType!=null&&i.hasOwnProperty("optionalType")){if(a.value===1)return"value: multiple values";a.value=1;{var c=d.onnx.TypeProto.Optional.verify(i.optionalType);if(c)return"optionalType."+c}}if(i.sparseTensorType!=null&&i.hasOwnProperty("sparseTensorType")){if(a.value===1)return"value: multiple values";a.value=1;{var c=d.onnx.TypeProto.SparseTensor.verify(i.sparseTensorType);if(c)return"sparseTensorType."+c}}return i.denotation!=null&&i.hasOwnProperty("denotation")&&!u.isString(i.denotation)?"denotation: string expected":null},o.fromObject=function(i){if(i instanceof d.onnx.TypeProto)return i;var a=new d.onnx.TypeProto;if(i.tensorType!=null){if(typeof i.tensorType!="object")throw TypeError(".onnx.TypeProto.tensorType: object expected");a.tensorType=d.onnx.TypeProto.Tensor.fromObject(i.tensorType)}if(i.sequenceType!=null){if(typeof i.sequenceType!="object")throw TypeError(".onnx.TypeProto.sequenceType: object expected");a.sequenceType=d.onnx.TypeProto.Sequence.fromObject(i.sequenceType)}if(i.mapType!=null){if(typeof i.mapType!="object")throw TypeError(".onnx.TypeProto.mapType: object expected");a.mapType=d.onnx.TypeProto.Map.fromObject(i.mapType)}if(i.optionalType!=null){if(typeof i.optionalType!="object")throw TypeError(".onnx.TypeProto.optionalType: object expected");a.optionalType=d.onnx.TypeProto.Optional.fromObject(i.optionalType)}if(i.sparseTensorType!=null){if(typeof i.sparseTensorType!="object")throw TypeError(".onnx.TypeProto.sparseTensorType: object expected");a.sparseTensorType=d.onnx.TypeProto.SparseTensor.fromObject(i.sparseTensorType)}return i.denotation!=null&&(a.denotation=String(i.denotation)),a},o.toObject=function(i,a){a||(a={});var c={};return a.defaults&&(c.denotation=""),i.tensorType!=null&&i.hasOwnProperty("tensorType")&&(c.tensorType=d.onnx.TypeProto.Tensor.toObject(i.tensorType,a),a.oneofs&&(c.value="tensorType")),i.sequenceType!=null&&i.hasOwnProperty("sequenceType")&&(c.sequenceType=d.onnx.TypeProto.Sequence.toObject(i.sequenceType,a),a.oneofs&&(c.value="sequenceType")),i.mapType!=null&&i.hasOwnProperty("mapType")&&(c.mapType=d.onnx.TypeProto.Map.toObject(i.mapType,a),a.oneofs&&(c.value="mapType")),i.denotation!=null&&i.hasOwnProperty("denotation")&&(c.denotation=i.denotation),i.sparseTensorType!=null&&i.hasOwnProperty("sparseTensorType")&&(c.sparseTensorType=d.onnx.TypeProto.SparseTensor.toObject(i.sparseTensorType,a),a.oneofs&&(c.value="sparseTensorType")),i.optionalType!=null&&i.hasOwnProperty("optionalType")&&(c.optionalType=d.onnx.TypeProto.Optional.toObject(i.optionalType,a),a.oneofs&&(c.value="optionalType")),c},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(i){return i===void 0&&(i="type.googleapis.com"),i+"/onnx.TypeProto"},o.Tensor=(function(){function i(a){if(a)for(var c=Object.keys(a),h=0;h<c.length;++h)a[c[h]]!=null&&(this[c[h]]=a[c[h]])}return i.prototype.elemType=0,i.prototype.shape=null,i.create=function(a){return new i(a)},i.encode=function(a,c){return c||(c=l.create()),a.elemType!=null&&Object.hasOwnProperty.call(a,"elemType")&&c.uint32(8).int32(a.elemType),a.shape!=null&&Object.hasOwnProperty.call(a,"shape")&&d.onnx.TensorShapeProto.encode(a.shape,c.uint32(18).fork()).ldelim(),c},i.encodeDelimited=function(a,c){return this.encode(a,c).ldelim()},i.decode=function(a,c){a instanceof s||(a=s.create(a));for(var h=c===void 0?a.len:a.pos+c,f=new d.onnx.TypeProto.Tensor;a.pos<h;){var g=a.uint32();switch(g>>>3){case 1:{f.elemType=a.int32();break}case 2:{f.shape=d.onnx.TensorShapeProto.decode(a,a.uint32());break}default:a.skipType(g&7);break}}return f},i.decodeDelimited=function(a){return a instanceof s||(a=new s(a)),this.decode(a,a.uint32())},i.verify=function(a){if(typeof a!="object"||a===null)return"object expected";if(a.elemType!=null&&a.hasOwnProperty("elemType")&&!u.isInteger(a.elemType))return"elemType: integer expected";if(a.shape!=null&&a.hasOwnProperty("shape")){var c=d.onnx.TensorShapeProto.verify(a.shape);if(c)return"shape."+c}return null},i.fromObject=function(a){if(a instanceof d.onnx.TypeProto.Tensor)return a;var c=new d.onnx.TypeProto.Tensor;if(a.elemType!=null&&(c.elemType=a.elemType|0),a.shape!=null){if(typeof a.shape!="object")throw TypeError(".onnx.TypeProto.Tensor.shape: object expected");c.shape=d.onnx.TensorShapeProto.fromObject(a.shape)}return c},i.toObject=function(a,c){c||(c={});var h={};return c.defaults&&(h.elemType=0,h.shape=null),a.elemType!=null&&a.hasOwnProperty("elemType")&&(h.elemType=a.elemType),a.shape!=null&&a.hasOwnProperty("shape")&&(h.shape=d.onnx.TensorShapeProto.toObject(a.shape,c)),h},i.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},i.getTypeUrl=function(a){return a===void 0&&(a="type.googleapis.com"),a+"/onnx.TypeProto.Tensor"},i})(),o.Sequence=(function(){function i(a){if(a)for(var c=Object.keys(a),h=0;h<c.length;++h)a[c[h]]!=null&&(this[c[h]]=a[c[h]])}return i.prototype.elemType=null,i.create=function(a){return new i(a)},i.encode=function(a,c){return c||(c=l.create()),a.elemType!=null&&Object.hasOwnProperty.call(a,"elemType")&&d.onnx.TypeProto.encode(a.elemType,c.uint32(10).fork()).ldelim(),c},i.encodeDelimited=function(a,c){return this.encode(a,c).ldelim()},i.decode=function(a,c){a instanceof s||(a=s.create(a));for(var h=c===void 0?a.len:a.pos+c,f=new d.onnx.TypeProto.Sequence;a.pos<h;){var g=a.uint32();g>>>3===1?f.elemType=d.onnx.TypeProto.decode(a,a.uint32()):a.skipType(g&7)}return f},i.decodeDelimited=function(a){return a instanceof s||(a=new s(a)),this.decode(a,a.uint32())},i.verify=function(a){if(typeof a!="object"||a===null)return"object expected";if(a.elemType!=null&&a.hasOwnProperty("elemType")){var c=d.onnx.TypeProto.verify(a.elemType);if(c)return"elemType."+c}return null},i.fromObject=function(a){if(a instanceof d.onnx.TypeProto.Sequence)return a;var c=new d.onnx.TypeProto.Sequence;if(a.elemType!=null){if(typeof a.elemType!="object")throw TypeError(".onnx.TypeProto.Sequence.elemType: object expected");c.elemType=d.onnx.TypeProto.fromObject(a.elemType)}return c},i.toObject=function(a,c){c||(c={});var h={};return c.defaults&&(h.elemType=null),a.elemType!=null&&a.hasOwnProperty("elemType")&&(h.elemType=d.onnx.TypeProto.toObject(a.elemType,c)),h},i.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},i.getTypeUrl=function(a){return a===void 0&&(a="type.googleapis.com"),a+"/onnx.TypeProto.Sequence"},i})(),o.Map=(function(){function i(a){if(a)for(var c=Object.keys(a),h=0;h<c.length;++h)a[c[h]]!=null&&(this[c[h]]=a[c[h]])}return i.prototype.keyType=0,i.prototype.valueType=null,i.create=function(a){return new i(a)},i.encode=function(a,c){return c||(c=l.create()),a.keyType!=null&&Object.hasOwnProperty.call(a,"keyType")&&c.uint32(8).int32(a.keyType),a.valueType!=null&&Object.hasOwnProperty.call(a,"valueType")&&d.onnx.TypeProto.encode(a.valueType,c.uint32(18).fork()).ldelim(),c},i.encodeDelimited=function(a,c){return this.encode(a,c).ldelim()},i.decode=function(a,c){a instanceof s||(a=s.create(a));for(var h=c===void 0?a.len:a.pos+c,f=new d.onnx.TypeProto.Map;a.pos<h;){var g=a.uint32();switch(g>>>3){case 1:{f.keyType=a.int32();break}case 2:{f.valueType=d.onnx.TypeProto.decode(a,a.uint32());break}default:a.skipType(g&7);break}}return f},i.decodeDelimited=function(a){return a instanceof s||(a=new s(a)),this.decode(a,a.uint32())},i.verify=function(a){if(typeof a!="object"||a===null)return"object expected";if(a.keyType!=null&&a.hasOwnProperty("keyType")&&!u.isInteger(a.keyType))return"keyType: integer expected";if(a.valueType!=null&&a.hasOwnProperty("valueType")){var c=d.onnx.TypeProto.verify(a.valueType);if(c)return"valueType."+c}return null},i.fromObject=function(a){if(a instanceof d.onnx.TypeProto.Map)return a;var c=new d.onnx.TypeProto.Map;if(a.keyType!=null&&(c.keyType=a.keyType|0),a.valueType!=null){if(typeof a.valueType!="object")throw TypeError(".onnx.TypeProto.Map.valueType: object expected");c.valueType=d.onnx.TypeProto.fromObject(a.valueType)}return c},i.toObject=function(a,c){c||(c={});var h={};return c.defaults&&(h.keyType=0,h.valueType=null),a.keyType!=null&&a.hasOwnProperty("keyType")&&(h.keyType=a.keyType),a.valueType!=null&&a.hasOwnProperty("valueType")&&(h.valueType=d.onnx.TypeProto.toObject(a.valueType,c)),h},i.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},i.getTypeUrl=function(a){return a===void 0&&(a="type.googleapis.com"),a+"/onnx.TypeProto.Map"},i})(),o.Optional=(function(){function i(a){if(a)for(var c=Object.keys(a),h=0;h<c.length;++h)a[c[h]]!=null&&(this[c[h]]=a[c[h]])}return i.prototype.elemType=null,i.create=function(a){return new i(a)},i.encode=function(a,c){return c||(c=l.create()),a.elemType!=null&&Object.hasOwnProperty.call(a,"elemType")&&d.onnx.TypeProto.encode(a.elemType,c.uint32(10).fork()).ldelim(),c},i.encodeDelimited=function(a,c){return this.encode(a,c).ldelim()},i.decode=function(a,c){a instanceof s||(a=s.create(a));for(var h=c===void 0?a.len:a.pos+c,f=new d.onnx.TypeProto.Optional;a.pos<h;){var g=a.uint32();g>>>3===1?f.elemType=d.onnx.TypeProto.decode(a,a.uint32()):a.skipType(g&7)}return f},i.decodeDelimited=function(a){return a instanceof s||(a=new s(a)),this.decode(a,a.uint32())},i.verify=function(a){if(typeof a!="object"||a===null)return"object expected";if(a.elemType!=null&&a.hasOwnProperty("elemType")){var c=d.onnx.TypeProto.verify(a.elemType);if(c)return"elemType."+c}return null},i.fromObject=function(a){if(a instanceof d.onnx.TypeProto.Optional)return a;var c=new d.onnx.TypeProto.Optional;if(a.elemType!=null){if(typeof a.elemType!="object")throw TypeError(".onnx.TypeProto.Optional.elemType: object expected");c.elemType=d.onnx.TypeProto.fromObject(a.elemType)}return c},i.toObject=function(a,c){c||(c={});var h={};return c.defaults&&(h.elemType=null),a.elemType!=null&&a.hasOwnProperty("elemType")&&(h.elemType=d.onnx.TypeProto.toObject(a.elemType,c)),h},i.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},i.getTypeUrl=function(a){return a===void 0&&(a="type.googleapis.com"),a+"/onnx.TypeProto.Optional"},i})(),o.SparseTensor=(function(){function i(a){if(a)for(var c=Object.keys(a),h=0;h<c.length;++h)a[c[h]]!=null&&(this[c[h]]=a[c[h]])}return i.prototype.elemType=0,i.prototype.shape=null,i.create=function(a){return new i(a)},i.encode=function(a,c){return c||(c=l.create()),a.elemType!=null&&Object.hasOwnProperty.call(a,"elemType")&&c.uint32(8).int32(a.elemType),a.shape!=null&&Object.hasOwnProperty.call(a,"shape")&&d.onnx.TensorShapeProto.encode(a.shape,c.uint32(18).fork()).ldelim(),c},i.encodeDelimited=function(a,c){return this.encode(a,c).ldelim()},i.decode=function(a,c){a instanceof s||(a=s.create(a));for(var h=c===void 0?a.len:a.pos+c,f=new d.onnx.TypeProto.SparseTensor;a.pos<h;){var g=a.uint32();switch(g>>>3){case 1:{f.elemType=a.int32();break}case 2:{f.shape=d.onnx.TensorShapeProto.decode(a,a.uint32());break}default:a.skipType(g&7);break}}return f},i.decodeDelimited=function(a){return a instanceof s||(a=new s(a)),this.decode(a,a.uint32())},i.verify=function(a){if(typeof a!="object"||a===null)return"object expected";if(a.elemType!=null&&a.hasOwnProperty("elemType")&&!u.isInteger(a.elemType))return"elemType: integer expected";if(a.shape!=null&&a.hasOwnProperty("shape")){var c=d.onnx.TensorShapeProto.verify(a.shape);if(c)return"shape."+c}return null},i.fromObject=function(a){if(a instanceof d.onnx.TypeProto.SparseTensor)return a;var c=new d.onnx.TypeProto.SparseTensor;if(a.elemType!=null&&(c.elemType=a.elemType|0),a.shape!=null){if(typeof a.shape!="object")throw TypeError(".onnx.TypeProto.SparseTensor.shape: object expected");c.shape=d.onnx.TensorShapeProto.fromObject(a.shape)}return c},i.toObject=function(a,c){c||(c={});var h={};return c.defaults&&(h.elemType=0,h.shape=null),a.elemType!=null&&a.hasOwnProperty("elemType")&&(h.elemType=a.elemType),a.shape!=null&&a.hasOwnProperty("shape")&&(h.shape=d.onnx.TensorShapeProto.toObject(a.shape,c)),h},i.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},i.getTypeUrl=function(a){return a===void 0&&(a="type.googleapis.com"),a+"/onnx.TypeProto.SparseTensor"},i})(),o})(),p.OperatorSetIdProto=(function(){function o(r){if(r)for(var i=Object.keys(r),a=0;a<i.length;++a)r[i[a]]!=null&&(this[i[a]]=r[i[a]])}return o.prototype.domain="",o.prototype.version=u.Long?u.Long.fromBits(0,0,!1):0,o.create=function(r){return new o(r)},o.encode=function(r,i){return i||(i=l.create()),r.domain!=null&&Object.hasOwnProperty.call(r,"domain")&&i.uint32(10).string(r.domain),r.version!=null&&Object.hasOwnProperty.call(r,"version")&&i.uint32(16).int64(r.version),i},o.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},o.decode=function(r,i){r instanceof s||(r=s.create(r));for(var a=i===void 0?r.len:r.pos+i,c=new d.onnx.OperatorSetIdProto;r.pos<a;){var h=r.uint32();switch(h>>>3){case 1:{c.domain=r.string();break}case 2:{c.version=r.int64();break}default:r.skipType(h&7);break}}return c},o.decodeDelimited=function(r){return r instanceof s||(r=new s(r)),this.decode(r,r.uint32())},o.verify=function(r){return typeof r!="object"||r===null?"object expected":r.domain!=null&&r.hasOwnProperty("domain")&&!u.isString(r.domain)?"domain: string expected":r.version!=null&&r.hasOwnProperty("version")&&!u.isInteger(r.version)&&!(r.version&&u.isInteger(r.version.low)&&u.isInteger(r.version.high))?"version: integer|Long expected":null},o.fromObject=function(r){if(r instanceof d.onnx.OperatorSetIdProto)return r;var i=new d.onnx.OperatorSetIdProto;return r.domain!=null&&(i.domain=String(r.domain)),r.version!=null&&(u.Long?(i.version=u.Long.fromValue(r.version)).unsigned=!1:typeof r.version=="string"?i.version=parseInt(r.version,10):typeof r.version=="number"?i.version=r.version:typeof r.version=="object"&&(i.version=new u.LongBits(r.version.low>>>0,r.version.high>>>0).toNumber())),i},o.toObject=function(r,i){i||(i={});var a={};if(i.defaults)if(a.domain="",u.Long){var c=new u.Long(0,0,!1);a.version=i.longs===String?c.toString():i.longs===Number?c.toNumber():c}else a.version=i.longs===String?"0":0;return r.domain!=null&&r.hasOwnProperty("domain")&&(a.domain=r.domain),r.version!=null&&r.hasOwnProperty("version")&&(typeof r.version=="number"?a.version=i.longs===String?String(r.version):r.version:a.version=i.longs===String?u.Long.prototype.toString.call(r.version):i.longs===Number?new u.LongBits(r.version.low>>>0,r.version.high>>>0).toNumber():r.version),a},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.OperatorSetIdProto"},o})(),p.OperatorStatus=(function(){var o={},r=Object.create(o);return r[o[0]="EXPERIMENTAL"]=0,r[o[1]="STABLE"]=1,r})(),p.FunctionProto=(function(){function o(r){if(this.input=[],this.output=[],this.attribute=[],this.attributeProto=[],this.node=[],this.opsetImport=[],r)for(var i=Object.keys(r),a=0;a<i.length;++a)r[i[a]]!=null&&(this[i[a]]=r[i[a]])}return o.prototype.name="",o.prototype.input=u.emptyArray,o.prototype.output=u.emptyArray,o.prototype.attribute=u.emptyArray,o.prototype.attributeProto=u.emptyArray,o.prototype.node=u.emptyArray,o.prototype.docString="",o.prototype.opsetImport=u.emptyArray,o.prototype.domain="",o.create=function(r){return new o(r)},o.encode=function(r,i){if(i||(i=l.create()),r.name!=null&&Object.hasOwnProperty.call(r,"name")&&i.uint32(10).string(r.name),r.input!=null&&r.input.length)for(var a=0;a<r.input.length;++a)i.uint32(34).string(r.input[a]);if(r.output!=null&&r.output.length)for(var a=0;a<r.output.length;++a)i.uint32(42).string(r.output[a]);if(r.attribute!=null&&r.attribute.length)for(var a=0;a<r.attribute.length;++a)i.uint32(50).string(r.attribute[a]);if(r.node!=null&&r.node.length)for(var a=0;a<r.node.length;++a)d.onnx.NodeProto.encode(r.node[a],i.uint32(58).fork()).ldelim();if(r.docString!=null&&Object.hasOwnProperty.call(r,"docString")&&i.uint32(66).string(r.docString),r.opsetImport!=null&&r.opsetImport.length)for(var a=0;a<r.opsetImport.length;++a)d.onnx.OperatorSetIdProto.encode(r.opsetImport[a],i.uint32(74).fork()).ldelim();if(r.domain!=null&&Object.hasOwnProperty.call(r,"domain")&&i.uint32(82).string(r.domain),r.attributeProto!=null&&r.attributeProto.length)for(var a=0;a<r.attributeProto.length;++a)d.onnx.AttributeProto.encode(r.attributeProto[a],i.uint32(90).fork()).ldelim();return i},o.encodeDelimited=function(r,i){return this.encode(r,i).ldelim()},o.decode=function(r,i){r instanceof s||(r=s.create(r));for(var a=i===void 0?r.len:r.pos+i,c=new d.onnx.FunctionProto;r.pos<a;){var h=r.uint32();switch(h>>>3){case 1:{c.name=r.string();break}case 4:{c.input&&c.input.length||(c.input=[]),c.input.push(r.string());break}case 5:{c.output&&c.output.length||(c.output=[]),c.output.push(r.string());break}case 6:{c.attribute&&c.attribute.length||(c.attribute=[]),c.attribute.push(r.string());break}case 11:{c.attributeProto&&c.attributeProto.length||(c.attributeProto=[]),c.attributeProto.push(d.onnx.AttributeProto.decode(r,r.uint32()));break}case 7:{c.node&&c.node.length||(c.node=[]),c.node.push(d.onnx.NodeProto.decode(r,r.uint32()));break}case 8:{c.docString=r.string();break}case 9:{c.opsetImport&&c.opsetImport.length||(c.opsetImport=[]),c.opsetImport.push(d.onnx.OperatorSetIdProto.decode(r,r.uint32()));break}case 10:{c.domain=r.string();break}default:r.skipType(h&7);break}}return c},o.decodeDelimited=function(r){return r instanceof s||(r=new s(r)),this.decode(r,r.uint32())},o.verify=function(r){if(typeof r!="object"||r===null)return"object expected";if(r.name!=null&&r.hasOwnProperty("name")&&!u.isString(r.name))return"name: string expected";if(r.input!=null&&r.hasOwnProperty("input")){if(!Array.isArray(r.input))return"input: array expected";for(var i=0;i<r.input.length;++i)if(!u.isString(r.input[i]))return"input: string[] expected"}if(r.output!=null&&r.hasOwnProperty("output")){if(!Array.isArray(r.output))return"output: array expected";for(var i=0;i<r.output.length;++i)if(!u.isString(r.output[i]))return"output: string[] expected"}if(r.attribute!=null&&r.hasOwnProperty("attribute")){if(!Array.isArray(r.attribute))return"attribute: array expected";for(var i=0;i<r.attribute.length;++i)if(!u.isString(r.attribute[i]))return"attribute: string[] expected"}if(r.attributeProto!=null&&r.hasOwnProperty("attributeProto")){if(!Array.isArray(r.attributeProto))return"attributeProto: array expected";for(var i=0;i<r.attributeProto.length;++i){var a=d.onnx.AttributeProto.verify(r.attributeProto[i]);if(a)return"attributeProto."+a}}if(r.node!=null&&r.hasOwnProperty("node")){if(!Array.isArray(r.node))return"node: array expected";for(var i=0;i<r.node.length;++i){var a=d.onnx.NodeProto.verify(r.node[i]);if(a)return"node."+a}}if(r.docString!=null&&r.hasOwnProperty("docString")&&!u.isString(r.docString))return"docString: string expected";if(r.opsetImport!=null&&r.hasOwnProperty("opsetImport")){if(!Array.isArray(r.opsetImport))return"opsetImport: array expected";for(var i=0;i<r.opsetImport.length;++i){var a=d.onnx.OperatorSetIdProto.verify(r.opsetImport[i]);if(a)return"opsetImport."+a}}return r.domain!=null&&r.hasOwnProperty("domain")&&!u.isString(r.domain)?"domain: string expected":null},o.fromObject=function(r){if(r instanceof d.onnx.FunctionProto)return r;var i=new d.onnx.FunctionProto;if(r.name!=null&&(i.name=String(r.name)),r.input){if(!Array.isArray(r.input))throw TypeError(".onnx.FunctionProto.input: array expected");i.input=[];for(var a=0;a<r.input.length;++a)i.input[a]=String(r.input[a])}if(r.output){if(!Array.isArray(r.output))throw TypeError(".onnx.FunctionProto.output: array expected");i.output=[];for(var a=0;a<r.output.length;++a)i.output[a]=String(r.output[a])}if(r.attribute){if(!Array.isArray(r.attribute))throw TypeError(".onnx.FunctionProto.attribute: array expected");i.attribute=[];for(var a=0;a<r.attribute.length;++a)i.attribute[a]=String(r.attribute[a])}if(r.attributeProto){if(!Array.isArray(r.attributeProto))throw TypeError(".onnx.FunctionProto.attributeProto: array expected");i.attributeProto=[];for(var a=0;a<r.attributeProto.length;++a){if(typeof r.attributeProto[a]!="object")throw TypeError(".onnx.FunctionProto.attributeProto: object expected");i.attributeProto[a]=d.onnx.AttributeProto.fromObject(r.attributeProto[a])}}if(r.node){if(!Array.isArray(r.node))throw TypeError(".onnx.FunctionProto.node: array expected");i.node=[];for(var a=0;a<r.node.length;++a){if(typeof r.node[a]!="object")throw TypeError(".onnx.FunctionProto.node: object expected");i.node[a]=d.onnx.NodeProto.fromObject(r.node[a])}}if(r.docString!=null&&(i.docString=String(r.docString)),r.opsetImport){if(!Array.isArray(r.opsetImport))throw TypeError(".onnx.FunctionProto.opsetImport: array expected");i.opsetImport=[];for(var a=0;a<r.opsetImport.length;++a){if(typeof r.opsetImport[a]!="object")throw TypeError(".onnx.FunctionProto.opsetImport: object expected");i.opsetImport[a]=d.onnx.OperatorSetIdProto.fromObject(r.opsetImport[a])}}return r.domain!=null&&(i.domain=String(r.domain)),i},o.toObject=function(r,i){i||(i={});var a={};if((i.arrays||i.defaults)&&(a.input=[],a.output=[],a.attribute=[],a.node=[],a.opsetImport=[],a.attributeProto=[]),i.defaults&&(a.name="",a.docString="",a.domain=""),r.name!=null&&r.hasOwnProperty("name")&&(a.name=r.name),r.input&&r.input.length){a.input=[];for(var c=0;c<r.input.length;++c)a.input[c]=r.input[c]}if(r.output&&r.output.length){a.output=[];for(var c=0;c<r.output.length;++c)a.output[c]=r.output[c]}if(r.attribute&&r.attribute.length){a.attribute=[];for(var c=0;c<r.attribute.length;++c)a.attribute[c]=r.attribute[c]}if(r.node&&r.node.length){a.node=[];for(var c=0;c<r.node.length;++c)a.node[c]=d.onnx.NodeProto.toObject(r.node[c],i)}if(r.docString!=null&&r.hasOwnProperty("docString")&&(a.docString=r.docString),r.opsetImport&&r.opsetImport.length){a.opsetImport=[];for(var c=0;c<r.opsetImport.length;++c)a.opsetImport[c]=d.onnx.OperatorSetIdProto.toObject(r.opsetImport[c],i)}if(r.domain!=null&&r.hasOwnProperty("domain")&&(a.domain=r.domain),r.attributeProto&&r.attributeProto.length){a.attributeProto=[];for(var c=0;c<r.attributeProto.length;++c)a.attributeProto[c]=d.onnx.AttributeProto.toObject(r.attributeProto[c],i)}return a},o.prototype.toJSON=function(){return this.constructor.toObject(this,n.util.toJSONOptions)},o.getTypeUrl=function(r){return r===void 0&&(r="type.googleapis.com"),r+"/onnx.FunctionProto"},o})(),p})(),t.exports=d});function Ff(e,t){if(!e)throw new Error(typeof t=="string"?t:t())}function ea(e){return new TextDecoder().decode(e)}var _e,Kr,As,ct,Lf,Le,pt,ee,ta,Mn,un,ln,fe=I(()=>{"use strict";Xh(),_e=Q(hn()),Sr(),Kr=class{static arraysEqual(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}},As=class{static preprocessInputShapes(e,t){let n=e.length===1?[1,e[0]]:e,s=t.length===1?[t[0],1]:t;return[n,s]}static postprocessOutputShape(e,t,n){t===1&&e.splice(e.length-2,1),n===1&&e.pop()}static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},ct=class Xr{static calcShape(t,n,s=!1){let l=t.length,u=n.length;if(l===0)return n;if(u===0)return t;let d=Math.max(t.length,n.length),p=new Array(d);if(s){if(l<2||u<2)return;let o=As.calcMatMulShape([t[l-2],t[l-1]],[n[u-2],n[u-1]]);if(o===void 0)return;[p[d-2],p[d-1]]=o}for(let o=s?3:1;o<=d;o++){let r=l-o<0?1:t[l-o],i=u-o<0?1:n[u-o];if(r!==i&&r>1&&i>1)return;p[d-o]=Math.max(r,i)}return p}static index(t,n){let s=new Array(n.length);return Xr.fillIndex(t,n,s),s}static fillIndex(t,n,s){let l=t.length-n.length;for(let u=0;u<n.length;u++)s[u]=t[l+u]%n[u]}static calc(t,n,s,l,u){let d=Xr.calcShape(t.dims,n.dims);if(d){if(l&&!ee.areEqual(d,t.dims))return;let p=ee.size(d),o=l?t:new Ue(d,u||t.type);if(d.length===0)o.set([],s(t.get([]),n.get([])));else{let r=new Array(d.length),i=new Array(t.dims.length),a=new Array(n.dims.length),c=0,h=0,f=!1,g=!1;t.dims.length===0&&(c=t.get([]),f=!0),n.dims.length===0&&(h=n.get([]),g=!0);let b;for(let y=0;y<p;y++){b=y;for(let m=d.length-1;m>=0;m--)r[m]=b%d[m],b=Math.floor(b/d[m]);f||(Xr.fillIndex(r,t.dims,i),c=t.get(i)),g||(Xr.fillIndex(r,n.dims,a),h=n.get(a)),o.set(r,s(c,h))}}return o}}static isValidBroadcast(t,n){let s=t.length,l=n.length;if(s>l)return!1;for(let u=1;u<=s;u++)if(t[s-u]!==1&&t[s-u]!==n[l-u])return!1;return!0}static getBroadcastDims(t,n){let s=t.length,l=[];for(let u=0;u<s;u++){let d=s-1-u,p=t[d]||1;(n[n.length-1-u]||1)>1&&p===1&&l.unshift(d)}return l}},Lf=class{static getShapeOfGemmResult(e,t,n,s,l){if(e.length!==2||n.length!==2)throw new Error("shape need to be of size 2");let u,d,p;t?(u=e[1],d=e[0]):(u=e[0],d=e[1]);let o=-1;if(s?(p=n[0],o=1):(p=n[1],o=0),n[o]!==d)throw new Error("dimension mismatch");if(u<=0||p<=0||d<=0)throw new Error("invalid shape specified");if(l&&!ct.isValidBroadcast(l,[u,p]))throw new Error("gemm: invalid bias shape for broadcast");return[u,p,d]}},Le=class ra{static tensorDataTypeFromProto(t){switch(t){case _e.onnx.TensorProto.DataType.INT8:return"int8";case _e.onnx.TensorProto.DataType.UINT8:return"uint8";case _e.onnx.TensorProto.DataType.BOOL:return"bool";case _e.onnx.TensorProto.DataType.INT16:return"int16";case _e.onnx.TensorProto.DataType.UINT16:return"uint16";case _e.onnx.TensorProto.DataType.INT32:return"int32";case _e.onnx.TensorProto.DataType.UINT32:return"uint32";case _e.onnx.TensorProto.DataType.FLOAT:return"float32";case _e.onnx.TensorProto.DataType.DOUBLE:return"float64";case _e.onnx.TensorProto.DataType.STRING:return"string";case _e.onnx.TensorProto.DataType.INT64:return"int32";case _e.onnx.TensorProto.DataType.UINT64:return"uint32";default:throw new Error(`unsupported data type: ${_e.onnx.TensorProto.DataType[t]}`)}}static tensorDataTypeStringToEnum(t){switch(t){case"int8":return _e.onnx.TensorProto.DataType.INT8;case"uint8":return _e.onnx.TensorProto.DataType.UINT8;case"bool":return _e.onnx.TensorProto.DataType.BOOL;case"int16":return _e.onnx.TensorProto.DataType.INT16;case"uint16":return _e.onnx.TensorProto.DataType.UINT16;case"int32":return _e.onnx.TensorProto.DataType.INT32;case"uint32":return _e.onnx.TensorProto.DataType.UINT32;case"float32":return _e.onnx.TensorProto.DataType.FLOAT;case"float64":return _e.onnx.TensorProto.DataType.DOUBLE;case"string":return _e.onnx.TensorProto.DataType.STRING;case"int64":return _e.onnx.TensorProto.DataType.INT64;case"uint64":return _e.onnx.TensorProto.DataType.UINT64;default:throw new Error(`unsupported data type: ${t}`)}}static tensorDimsFromProto(t){return t.map(n=>ur.isLong(n)?n.toNumber():n)}static tensorValueTypeFromProto(t){return{tensorType:ra.tensorDataTypeFromProto(t.elemType),shape:{dims:ra.tensorDimsFromProto(t.shape.dim.map(n=>n.dimValue))}}}static tensorDimsFromORTFormat(t){let n=[];for(let s=0;s<t.dimsLength();s++)n.push(pt.longToNumber(t.dims(s)));return n}static tensorAttributesFromORTFormat(t){let n=[];for(let s=0;s<t.attributesLength();s++)n.push(t.attributes(s));return n}},pt=class{static longToNumber(e){return ur.isLong(e)?e.toNumber():typeof e=="bigint"?Number(e):e}static isLong(e){return ur.isLong(e)||typeof e=="bigint"}},ee=class Et{static size(t){return Et.getSizeFromDimensionRange(t,0,t.length)}static sizeFromDimension(t,n){if(n<0||n>t.length)throw new Error(`invalid dimension of ${n} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return Et.getSizeFromDimensionRange(t,n,t.length)}static sizeToDimension(t,n){if(n<0||n>t.length)throw new Error(`invalid dimension of ${n} for sizeToDimension as Tensor has ${t.length} dimensions.`);return Et.getSizeFromDimensionRange(t,0,n)}static getSizeFromDimensionRange(t,n,s){let l=1;for(let u=n;u<s;u++){if(t[u]<=0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains 0 or negative values in them.");l*=t[u]}return l}static computeStrides(t){let n=t.length;if(n===0)return[];if(n===1)return[1];let s=new Array(n);s[n-1]=1,s[n-2]=t[n-1];for(let l=n-3;l>=0;--l)s[l]=s[l+1]*t[l+1];return s}static transpose(t){return t.slice().reverse()}static indicesToOffset(t,n,s){s===void 0&&(s=t.length);let l=0;for(let u=0;u<s;++u)l+=n[u]*t[u];return l}static offsetToIndices(t,n){let s=n.length;if(s===0)return[];if(s===1)return[t*n[0]];let l=new Array(n.length);for(let u=0;u<l.length-1;++u)l[u]=Math.floor(t/n[u]),t-=l[u]*n[u];return l[l.length-1]=t,l}static normalizeAxis(t,n){if(t<-n&&t>=n)throw new Error("unsupported axis for this operation.");return t<0?t+n:t}static normalizeAxes(t,n){return t.map(s=>this.normalizeAxis(s,n))}static incrementIndex(t,n,s){if(n.length===0||t.length===0)throw new Error("Index incrementing unsupported for scalar Tensor");if(s===void 0)s=n.length;else if(s<=0||s>n.length)throw new Error("Incorrect axis to increment on");for(let l=s-1;l>=0&&(t[l]++,!(t[l]<n[l]));--l)t[l]=0}static calculateReshapedDims(t,n){if(n.length===0){if(t.length===0||Et.size(t)===1)return[];throw new Error("cannot reshape to a scalar Tensor")}let s=n.length,l=new Array(s),u=-1,d=1;for(let o=0;o<s;o++){if(n[o]<-1)throw new Error("a dimension in shape hints cannot be less than -1");if(n[o]===-1){if(u!==-1)throw new Error("at most one dimension in shape hints can be -1");u=o}else{if(n[o]===0){if(o>=t.length)throw new Error("the dimension with value zero exceeds the dimension size of the input tensor");l[o]=t[o]}else l[o]=n[o];d*=l[o]}}let p=Et.size(t);if(u!==-1){if(p%d!==0)throw new Error(`the input tensor cannot be reshaped to the requested shape. Input shape: [${t}] Output shape: [${n}]`);l[u]=p/d}else if(d!==p)throw new Error("reshapedDims and originalDims don't have matching sizes");return l}static sortBasedOnPerm(t,n){return n?n.map(s=>t[s]):t.slice().reverse()}static padShape(t,n){let s=t.length;return t.map((l,u)=>l+n[u]+n[u+s])}static areEqual(t,n){return t.length!==n.length?!1:t.every((s,l)=>s===n[l])}static validateDimsAndCalcSize(t){if(t.length>6)throw new TypeError("Only rank 0 to 6 is supported for tensor shape.");let n=1;for(let s of t){if(!Number.isInteger(s))throw new TypeError(`Invalid shape: ${s} is not an integer`);if(s<0||s>2147483647)throw new TypeError(`Invalid shape: length ${s} is not allowed`);n*=s}return n}static flattenShape(t,n){n<0&&(n+=t.length);let s=t.reduce((u,d)=>u*d,1),l=t.slice(n).reduce((u,d)=>u*d,1);return[s/l,l]}static squeezeShape(t,n){let s=new Array;n=Et.normalizeAxes(n,t.length);for(let l=0;l<t.length;l++){let u=n.indexOf(l)>=0;if(u&&t[l]!==1)throw new Error("squeeze an axis of size different than 1");(n.length===0&&t[l]>1||n.length>0&&!u)&&s.push(t[l])}return s}static unsqueezeShape(t,n){let s=new Array(t.length+n.length);s.fill(0);for(let u=0;u<n.length;u++){let d=Et.normalizeAxis(n[u],s.length);if(d>=s.length)throw new Error("'axes' has an out of range axis");if(s[d]!==0)throw new Error("'axes' has a duplicate axis");s[d]=1}let l=0;for(let u=0;u<s.length;u++)s[u]===0&&(s[u]=t[l++]);if(l!==t.length)throw new Error("the unsqueezed dimension could not be established");return s}},ta=class Vf{static splitShape(t,n,s,l){if(s.length===0){if(!l)throw new Error("need to know number of outputs when the 'split' attribute is not specified");Vf.determineSplit(t[n],l,s)}let u=[],d=[0];for(let p=0;p<s.length;++p){p!==0&&d.push(d[p-1]+s[p-1]);let o=t.slice();o[n]=s[p],u.push(o)}return[u,d]}static determineSplit(t,n,s){if(t%n!==0)throw new Error("cannot split tensor to equal sized parts");for(let l=0;l<n;++l)s.push(t/n)}},Mn=class Pt{static adjustPoolAttributes(t,n,s,l,u,d){if(!t&&s.length!==n.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let p=0;p<n.length-2;p++)p>=s.length?s.push(n[p+2]):s[p]=n[p+2];for(let p=0;p<s.length;p++)if(p<l.length){if(l[p]<0)throw new Error("strides should be greater than or equal to 1")}else l.push(1);for(let p=0;p<s.length;p++)if(p<u.length){if(u[p]<0)throw new Error("dilations should be greater than or equal to 1")}else u.push(1);for(let p=0;p<s.length*2;p++)if(p<d.length){if(d[p]<0)throw new Error("pad should be greater than or equal to 1")}else d.push(0);for(let p=0;p<s.length;p++){if(s[p]<=0)throw new Error("kernel shapes need to be greater than 0");if(d[p]>=s[p]||d[p+s.length]>=s[p])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,n,s,l,u,d){if(d){if(u.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(n.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(l.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let p=0;p<t.length-2;p++)Pt.adjustPadAndReturnShape(t[p+2],n[p],s[p],l[p],u,p,p+t.length-2,d)}}static computePoolOutputShape(t,n,s,l,u,d,p,o=0){if(n.length<=0)throw new Error("input shape must be of size greater than 0");let r=[n[0],n[1]];return Pt.computeShapeHelper(t,n,r,s,l,u,d,p,o),r}static computeConvOutputShape(t,n,s,l,u,d,p){if(t.length<=0||n.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let o=[t[0],n[0]];return Pt.computeShapeHelper(!1,t,o,s,l,u,d,p),o}static computeShapeHelper(t,n,s,l,u,d,p,o,r=0){if(t)for(let i=0;i<n.length-2;i++)s.push(1);else for(let i=0;i<n.length-2;i++)s.push(Pt.adjustPadAndReturnShape(n[i+2],l[i],u[i],d[i],p,i,i+n.length-2,o,r))}static computeOutputSize(t,n,s,l,u){let d=Math.floor(t/n)+1;return u===1&&(d=Math.ceil(t/n)+1,(d-1)*n>=s+l&&(d-=1)),d}static adjustPadAndReturnShape(t,n,s,l,u,d,p,o,r=0){let i=s*(l-1)+1;if(o&&o!=="NOTSET")switch(o){case"VALID":return u[d]=0,u[p]=0,Pt.computeOutputSize(t-i,n,t,0,r);case"SAME_LOWER":case"SAME_UPPER":if(s!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let a=(Math.floor((t+n-1)/n)-1)*n+l-t;return u[d]=Math.floor(o==="SAME_LOWER"?(a+1)/2:a/2),u[p]=a-u[d],Pt.computeOutputSize(t+u[d]+u[p]-i,n,t,u[d],r)}default:throw new Error("Unsupported AutoPad type")}else return Pt.computeOutputSize(t+u[d]+u[p]-i,n,t,u[d],r)}},un=-34028234663852886e22,ln=34028234663852886e22});function fw(e){switch(e){case"bool":case"int8":case"uint8":return 1;case"int16":case"uint16":return 2;case"int32":case"uint32":case"float32":return 4;case"float64":return 8;default:throw new Error(`cannot calculate sizeof() on type ${e}`)}}function ks(e){switch(e){case te.onnx.TensorProto.DataType.UINT8:case te.onnx.TensorProto.DataType.INT8:case te.onnx.TensorProto.DataType.BOOL:return 1;case te.onnx.TensorProto.DataType.UINT16:case te.onnx.TensorProto.DataType.INT16:return 2;case te.onnx.TensorProto.DataType.FLOAT:case te.onnx.TensorProto.DataType.INT32:case te.onnx.TensorProto.DataType.UINT32:return 4;case te.onnx.TensorProto.DataType.INT64:case te.onnx.TensorProto.DataType.DOUBLE:case te.onnx.TensorProto.DataType.UINT64:return 8;default:throw new Error(`cannot calculate sizeof() on type ${te.onnx.TensorProto.DataType[e]}`)}}function gw(e,t){return new(Uf(t))(e)}function Uf(e){switch(e){case"bool":case"uint8":return Uint8Array;case"int8":return Int8Array;case"int16":return Int16Array;case"uint16":return Uint16Array;case"int32":return Int32Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"float32":return Float32Array;case"float64":return Float64Array;default:throw new Error("unspecified error")}}function na(e,t){if(t===te.onnx.TensorProto.DataType.INT64||t===Cn.TensorDataType.INT64){if(e.greaterThanOrEqual(2147483648)||e.lessThan(-2147483648))throw new TypeError("int64 is not supported")}else if(t===te.onnx.TensorProto.DataType.UINT32||t===Cn.TensorDataType.UINT32||t===te.onnx.TensorProto.DataType.UINT64||t===Cn.TensorDataType.UINT64){if(e.greaterThanOrEqual(4294967296)||e.lessThan(0))throw new TypeError("uint64 is not supported")}else throw new TypeError(`not a LONG type: ${te.onnx.TensorProto.DataType[t]}`);return e.toNumber()}function Ds(e,t,n){switch(t){case te.onnx.TensorProto.DataType.BOOL:case te.onnx.TensorProto.DataType.UINT8:return e.getUint8(n);case te.onnx.TensorProto.DataType.INT8:return e.getInt8(n);case te.onnx.TensorProto.DataType.UINT16:return e.getUint16(n,!0);case te.onnx.TensorProto.DataType.INT16:return e.getInt16(n,!0);case te.onnx.TensorProto.DataType.FLOAT:return e.getFloat32(n,!0);case te.onnx.TensorProto.DataType.INT32:return e.getInt32(n,!0);case te.onnx.TensorProto.DataType.UINT32:return e.getUint32(n,!0);case te.onnx.TensorProto.DataType.INT64:return na(ur.fromBits(e.getUint32(n,!0),e.getUint32(n+4,!0),!1),t);case te.onnx.TensorProto.DataType.DOUBLE:return e.getFloat64(n,!0);case te.onnx.TensorProto.DataType.UINT64:return na(ur.fromBits(e.getUint32(n,!0),e.getUint32(n+4,!0),!0),t);default:throw new Error(`cannot read from DataView for type ${te.onnx.TensorProto.DataType[t]}`)}}var zs,te,Ue,Sr=I(()=>{"use strict";zs=Q(yv()),Xh(),Yn(),te=Q(hn()),fe(),Ue=class Rn{constructor(t,n,s,l,u,d=zs.Guid.create()){this.dims=t,this.type=n,this.dataProvider=s,this.asyncDataProvider=l,this.cache=u,this.dataId=d,this.size=ee.validateDimsAndCalcSize(t);let p=this.size,o=s===void 0&&l===void 0&&u===void 0;if(u!==void 0&&u.length!==p)throw new RangeError("Input dims doesn't match data length.");if(n==="string"){if(u!==void 0&&(!Array.isArray(u)||!u.every(r=>typeof r=="string")))throw new TypeError("cache should be a string array");o&&(this.cache=new Array(p))}else{if(u!==void 0){let r=Uf(n);if(!(u instanceof r))throw new TypeError(`cache should be type ${r.name}`)}if(o){let r=new ArrayBuffer(p*fw(n));this.cache=gw(r,n)}}}get data(){if(this.cache===void 0){let t=this.dataProvider(this.dataId);if(t.length!==this.size)throw new Error("Length of data provided by the Data Provider is inconsistent with the dims of this Tensor.");this.cache=t}return this.cache}get stringData(){if(this.type!=="string")throw new TypeError("data type is not string");return this.data}get integerData(){switch(this.type){case"uint8":case"int8":case"uint16":case"int16":case"int32":case"uint32":case"bool":return this.data;default:throw new TypeError("data type is not integer (uint8, int8, uint16, int16, int32, uint32, bool)")}}get floatData(){switch(this.type){case"float32":case"float64":return this.data;default:throw new TypeError("data type is not float (float32, float64)")}}get numberData(){if(this.type!=="string")return this.data;throw new TypeError("type cannot be non-number (string)")}get(t){return this.data[ee.indicesToOffset(t,this.strides)]}set(t,n){this.data[ee.indicesToOffset(t,this.strides)]=n}async getData(){return this.cache===void 0&&(this.cache=await this.asyncDataProvider(this.dataId)),this.cache}get strides(){return this._strides||(this._strides=ee.computeStrides(this.dims)),this._strides}static fromProto(t){if(!t)throw new Error("cannot construct Value from an empty tensor");let n=Le.tensorDataTypeFromProto(t.dataType),s=Le.tensorDimsFromProto(t.dims),l=new Rn(s,n);if(n==="string")t.stringData.forEach((u,d)=>{l.data[d]=ea(u)});else if(t.rawData&&typeof t.rawData.byteLength=="number"&&t.rawData.byteLength>0){let u=l.data,d=new DataView(t.rawData.buffer,t.rawData.byteOffset,t.rawData.byteLength),p=ks(t.dataType),o=t.rawData.byteLength/p;if(t.rawData.byteLength%p!==0)throw new Error("invalid buffer length");if(u.length!==o)throw new Error("buffer length mismatch");for(let r=0;r<o;r++){let i=Ds(d,t.dataType,r*p);u[r]=i}}else{let u;switch(t.dataType){case te.onnx.TensorProto.DataType.FLOAT:u=t.floatData;break;case te.onnx.TensorProto.DataType.INT32:case te.onnx.TensorProto.DataType.INT16:case te.onnx.TensorProto.DataType.UINT16:case te.onnx.TensorProto.DataType.INT8:case te.onnx.TensorProto.DataType.UINT8:case te.onnx.TensorProto.DataType.BOOL:u=t.int32Data;break;case te.onnx.TensorProto.DataType.INT64:u=t.int64Data;break;case te.onnx.TensorProto.DataType.DOUBLE:u=t.doubleData;break;case te.onnx.TensorProto.DataType.UINT32:case te.onnx.TensorProto.DataType.UINT64:u=t.uint64Data;break;default:throw new Error("unspecific error")}if(u==null)throw new Error("failed to populate data from a tensorproto value");let d=l.data;if(d.length!==u.length)throw new Error("array length mismatch");for(let p=0;p<u.length;p++){let o=u[p];ur.isLong(o)?d[p]=na(o,t.dataType):d[p]=o}}return l}static fromData(t,n,s){return new Rn(n,s,void 0,void 0,t)}static fromOrtTensor(t){if(!t)throw new Error("cannot construct Value from an empty tensor");let n=Le.tensorDimsFromORTFormat(t),s=Le.tensorDataTypeFromProto(t.dataType()),l=new Rn(n,s);if(s==="string")for(let u=0;u<t.stringDataLength();u++)l.data[u]=t.stringData(u);else if(t.rawDataArray()&&typeof t.rawDataLength()=="number"&&t.rawDataLength()>0){let u=l.data,d=new DataView(t.rawDataArray().buffer,t.rawDataArray().byteOffset,t.rawDataLength()),p=ks(t.dataType()),o=t.rawDataLength()/p;if(t.rawDataLength()%p!==0)throw new Error("invalid buffer length");if(u.length!==o)throw new Error("buffer length mismatch");for(let r=0;r<o;r++){let i=Ds(d,t.dataType(),r*p);u[r]=i}}return l}}});function se(e){return e===1?qf:Gf}function mw(e){let t=se(e);return`${t.version}
      precision highp float;
      ${t.attribute} vec3 position;
      ${t.attribute} vec2 textureCoord;

      ${t.varyingVertex} vec2 TexCoords;

      void main()
      {
          gl_Position = vec4(position, 1.0);
          TexCoords = textureCoord;
      }`}function bw(e){let t=se(e);return`${t.version}
    precision highp float;
    precision highp int;
    precision highp sampler2D;
    ${t.varyingFrag} vec2 TexCoords;
    ${t.outputDeclaration}
    const vec2 halfCR = vec2(0.5, 0.5);

    // Custom vector types to handle higher dimenalities.
    struct ivec5
    {
      int x;
      int y;
      int z;
      int w;
      int u;
    };

    struct ivec6
    {
      int x;
      int y;
      int z;
      int w;
      int u;
      int v;
    };

    int imod(int x, int y) {
      return x - y * (x / y);
    }

    `}function yw(e,t){let n=se(e);return`
  void main() {
    int indices[${t}];
    toVec(TexCoords, indices);
    vec4 result = vec4(process(indices));
    ${n.output} = result;
  }
  `}var qf,Gf,$e=I(()=>{"use strict";qf={version:"",attribute:"attribute",varyingVertex:"varying",varyingFrag:"varying",texture2D:"texture2D",output:"gl_FragColor",outputDeclaration:""},Gf={version:"#version 300 es",attribute:"in",varyingVertex:"out",varyingFrag:"in",texture2D:"texture",output:"outputColor",outputDeclaration:"out vec4 outputColor;"}}),le=I(()=>{"use strict"});async function Ns(e,t=s=>0,n){return new Promise((s,l)=>{let u=0,d=()=>{if(e()){s();return}u++;let p=t(u);setTimeout(d,p)};d()})}function ci(e){return Ff(typeof e<"u"&&e.length!==0,()=>"empty string found for sampler name"),"get"+e.charAt(0).toUpperCase()+e.slice(1)}function _w(e){return Ff(typeof e<"u"&&e.length!==0,()=>"empty string found for sampler name"),"get"+e.charAt(0).toUpperCase()+e.slice(1)+"AtOutCoords"}function Dr(e,t){let n=JSON.parse(JSON.stringify(e));return n=t,n}function zr(e,t){return t.map(n=>e[n]).join(", ")}function Ct(e){if(e<=1)return"int";if(e===2)return"ivec2";if(e===3)return"ivec3";if(e===4)return"ivec4";if(e===5)return"ivec5";if(e===6)return"ivec6";throw Error(`GPU for rank ${e} is not yet supported`)}function xr(e=6){return["x","y","z","w","u","v"].slice(0,e)}var yt=I(()=>{"use strict";fe()});function vw(e,t){return xr(t).map(n=>`${e}.${n}`)}function Ga(e,t){return t===1?[e]:vw(e,t)}function fn(){return`
    float getChannel(vec4 frag, int dim) {
      int modCoord = imod(dim, 2);
      return modCoord == 0 ? frag.r : frag.g;
    }

    float getChannel(vec4 frag, vec2 innerDims) {
      vec2 modCoord = mod(innerDims, 2.);
      return modCoord.x == 0. ?
        (modCoord.y == 0. ? frag.r : frag.g) :
        (modCoord.y == 0. ? frag.b : frag.a);
    }
  `}var Or=I(()=>{"use strict";yt()});function ww(e,t,n){if(e===0)return"false";if(e===1)return`rc > ${t[0]}`;let s="";for(let l=e-2;l<e;l++)s+=`${n[l]} >= ${t[l-e+2]}`,l<e-1&&(s+="||");return s}function xw(e,t){let n=e.length;if(n===0)return"getA(), 0, 0, 0";if(n===1)return`getA(rc),
            rc + 1 >= ${e[0]} ? 0. : getA(rc + 1),
            0, 0`;let s="r, c",l="r, cp1",u="rp1, c",d="rp1, cp1",p="";if(n>2)for(let o=0;o<n-2;++o)p=p+`${t[o]},`;return`getA(${p}${s}),
          rEdge ? 0. : getA(${p}${u}),
          cEdge ? 0. : getA(${p}${l}),
          rEdge || cEdge ? 0. : getA(${p}${d})`}function $w(e,t,n,s){return e===0||e===1?"":`
    int r = ${t[e-2]};
    int c = ${t[e-1]};
    int rp1 = ${t[e-2]} + 1;
    int cp1 = ${t[e-1]} + 1;
    bool rEdge = rp1 >= ${s};
    bool cEdge = cp1 >= ${n};
    `}var hi,Cs,Hf,Tw=I(()=>{"use strict";$e(),le(),yt(),Or(),hi={name:"pack",inputNames:["A"],inputTypes:[1]},Cs=(e,t)=>{let n=se(e.session.backend.glContext.version),s=t.dims,l=s.length,u=t.dims.length,d=Ct(u),p=Ga("rc",u),o=$w(u,p,s[s.length-2],s[s.length-1]),r;l===0?r=[1,1]:l===1?r=[s[0],1]:r=[s[u-1],s[u-2]];let i=ww(u,r,p),a=xw(s,p),c=`
        void main() {
          ${d} rc = getOutputCoords();

          if(${i}) {
            ${n.output} = vec4(0);
          } else {
            ${o}

            ${n.output} = vec4(${a});
          }
        }
      `;return{...hi,hasMain:!0,output:{dims:t.dims,type:t.type,textureType:2},shaderSource:c}},Hf=(e,t)=>({...hi,get:()=>Cs(e,t)})});function Rs(e){if(e.length===0)return[1,1,1];let t=1;for(let n=0;n<e.length-2;++n)t*=e[n];return[t,e.length>1?e[e.length-2]:1,e[e.length-1]]}function Iw(e,t){let n=!1;return e.length===0||t.length===0?n=!0:e.length<2||t.length<2?n=e[e.length-1]===t[t.length-1]:n=e[e.length-1]===t[t.length-1]&&e[e.length-2]===t[t.length-2],n}function Sw(e){let t=ee.computeStrides(e),n=["b","r","c"],s="index";return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${t.map((l,u)=>{let d=`int ${n[u]} = ${s} / ${l}`,p=u===t.length-1?`int ${n[u+1]} = ${s} - ${n[u]} * ${l}`:`index -= ${n[u]} * ${l}`;return`${d}; ${p};`}).join("")}
      return ivec3(b, r, c);
    }
  `}function Ow(e){let t=ee.computeStrides(e);return`
  int getFlattenedIndex(ivec3 coords) {
    // reverse y, z order
    return coords.x * ${t[0]} + coords.z * ${t[1]} + coords.y;
  }
`}var Bs,js,Wf,Ew=I(()=>{"use strict";fe(),$e(),le(),Or(),Bs=e=>({name:"Reshape (packed)",inputTypes:[2],inputNames:["A"],cacheHint:`${e}`}),js=(e,t,n,s)=>{let l=t.dims,u=s,d="";for(let r=0;r<4;r++){let i="";switch(r){case 0:i="outputCoords = rc;";break;case 1:i="outputCoords = ivec3(rc.x, rc.y+1, rc.z);";break;case 2:i="outputCoords = ivec3(rc.x, rc.y, rc.z+1);";break;case 3:i="outputCoords = ivec3(rc.x, rc.y+1, rc.z+1);";break;default:throw new Error}d+=`
        ${i}
        ${r>0?"if(outputCoords.y < rows && outputCoords.z < cols){":""}
          int flattenedIndex = getFlattenedIndex(outputCoords);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flattenedIndex);
          vec2 innerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${r}] = getChannel(getA(inputRC.x, inputRC.y, inputRC.z), innerDims);

        ${r>0?"}":""}
      `}let p=se(e.session.backend.glContext.version),o=`
      ${Sw(l)}
      ${Ow(u)}
      ${fn()}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.0);

        ivec3 outputCoords;
        int rows = ${u[2]};
        int cols = ${u[1]};

        ${d}
        ${p.output} = result;
      }
    `;return{...n,output:{dims:u,type:t.type,textureType:2},shaderSource:o,hasMain:!0}},Wf=(e,t,n)=>{let s=Bs(n);return{...s,get:()=>js(e,t,s,n)}}}),ia,Pw=I(()=>{"use strict";$e(),le(),ia=(e,t)=>{let n=t.shape,s=se(e.session.backend.glContext.version),l=`
    const float FLOAT_MAX = 1.70141184e38;
    const float FLOAT_MIN = 1.17549435e-38;

    bool isNaN(float val) {
      return (val < 1.0 || 0.0 < val || val == 0.0) ? false : true;
    }

    highp vec4 encodeAsUint8(highp float v) {
      if (isNaN(v)) {
        return vec4(255, 255, 255, 255);
      }

      highp float av = abs(v);

      if(av < FLOAT_MIN) {
        return vec4(0.0, 0.0, 0.0, 0.0);
      } else if(v > FLOAT_MAX) {
        return vec4(0.0, 0.0, 128.0, 127.0) / 255.0;
      } else if(v < -FLOAT_MAX) {
        return vec4(0.0, 0.0,  128.0, 255.0) / 255.0;
      }

      highp vec4 c = vec4(0,0,0,0);

      highp float e = floor(log2(av));
      highp float m = exp2(fract(log2(av))) - 1.0;

      c[2] = floor(128.0 * m);
      m -= c[2] / 128.0;
      c[1] = floor(32768.0 * m);
      m -= c[1] / 32768.0;
      c[0] = floor(8388608.0 * m);

      highp float ebias = e + 127.0;
      c[3] = floor(ebias / 2.0);
      ebias -= c[3] * 2.0;
      c[2] += floor(ebias) * 128.0;

      c[3] += 128.0 * step(0.0, -v);

      return c / 255.0;
    }

    void main() {
      float value = ${s.texture2D}(X,TexCoords).r;
      ${s.output} = encodeAsUint8(value);
    }`,u={name:"Uint8Encode",inputTypes:[0],inputNames:["X"],output:{dims:n,type:t.tensor.type,textureType:3},shaderSource:l,hasMain:!0};return e.executeProgram(u,[t.tensor])}});function Aw(e,t){if(e===1)return"rc";let n="";for(let s=0;s<e;s++)n+=t[s],s<e-1&&(n+=",");return n}var fi,Ms,Kf,kw=I(()=>{"use strict";$e(),le(),yt(),Or(),fi={name:"unpack",inputNames:["A"],inputTypes:[2]},Ms=(e,t)=>{let n=t.dims.length,s=Ga("rc",n),l=s.slice(-2),u=Ct(n),d=fn(),p=t.dims.length===0?"":Aw(n,s),o=n<=1?"rc":`vec2(${l.join(",")})`,r=se(e.session.backend.glContext.version),i=`
    ${d}
    void main() {
      ${u} rc = getOutputCoords();

       // Sample the texture with the coords to get the rgba channel value.
       vec4 packedInput = getA(${p});

       ${r.output} = vec4(getChannel(packedInput, ${o}), 0, 0, 0);
     }
   `;return{...fi,hasMain:!0,output:{dims:t.dims,type:t.type,textureType:0},shaderSource:i}},Kf=(e,t)=>({...fi,get:()=>Ms(e,t)})}),Xf,oa,Zf,Fn=I(()=>{"use strict";ut(),Xf=class{constructor(e,t=1){if(t===1)this.internalFormat=e.R32F,this.format=e.RED,this.textureType=e.FLOAT,this.channelSize=t;else if(t===4)this.internalFormat=e.RGBA32F,this.format=e.RGBA,this.textureType=e.FLOAT,this.channelSize=t;else throw new Error(`Invalid number of channels: ${t}`)}encode(e,t){let n,s;return e.constructor!==Float32Array&&(Ie.warning("Encoder","data was not of type Float32; creating new Float32Array"),s=new Float32Array(e)),t*this.channelSize>e.length?(Ie.warning("Encoder","Source data too small. Allocating larger array"),s=e,n=this.allocate(t*this.channelSize),s.forEach((l,u)=>n[u]=l)):(s=e,n=s),n}allocate(e){return new Float32Array(e*4)}decode(e,t){return this.channelSize===1?e.filter((n,s)=>s%4===0).subarray(0,t):e.subarray(0,t)}},oa=class{constructor(e,t=1,n){if(t!==1&&t!==4)throw new Error(`Invalid number of channels: ${t}`);this.internalFormat=e.RGBA,this.format=e.RGBA,this.channelSize=t,this.textureType=n||e.FLOAT}encode(e,t){let n=e;return this.channelSize===1&&(Ie.verbose("Encoder","Exploding into a larger array"),n=this.allocate(t),e.forEach((s,l)=>n[l*4]=s)),n}allocate(e){return new Float32Array(e*4)}decode(e,t){return this.channelSize===1?e.filter((n,s)=>s%4===0).subarray(0,t):e.subarray(0,t)}},Zf=class{constructor(e,t=1){if(this.channelSize=4,t===1)this.internalFormat=e.ALPHA,this.format=e.ALPHA,this.textureType=e.UNSIGNED_BYTE,this.channelSize=t;else if(t===4)this.internalFormat=e.RGBA,this.format=e.RGBA,this.textureType=e.UNSIGNED_BYTE,this.channelSize=t;else throw new Error(`Invalid number of channels: ${t}`)}encode(e,t){return new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}allocate(e){return new Uint8Array(e*this.channelSize)}decode(e,t){if(e instanceof Uint8Array)return e.subarray(0,t);throw new Error(`Invalid array type: ${e.constructor}`)}}}),rn,Jf,aa,Dw=I(()=>{"use strict";fe(),le(),rn=(e,t,n)=>{let s=n===0||n===1?1:4,l=n===2,u=n===1||n===2,d=n===4?t.length-1:void 0,p=n===4?t.map((o,r)=>r===t.length-1?o*4:o):void 0;return aa(e,t,s,p,{isPacked:l,reverseWH:u,breakAxis:d})},Jf=(e,t,n)=>{let s=rn(e,t,n);return[s.width,s.height]},aa=(e,t,n=1,s,l)=>{let u=!!(l&&l.isPacked),[d,p]=e.computeTextureWH(u&&s||t,l),o=t.length,r=t.slice(0);if(o===0&&(r=[1]),n===1)s=t;else if(u){if(n!==4)throw new Error("a packed texture must be 4-channel");s=t,o>0&&(r[o-1]=Math.ceil(r[o-1]/2)),o>1&&(r[o-2]=Math.ceil(r[o-2]/2))}else if(!s)throw new Error("Unpacked shape is needed when using channels > 1");return{width:d,height:p,channels:n,isPacked:u,shape:r,strides:ee.computeStrides(r),unpackedShape:s,reversedWH:l&&l.reverseWH}}}),Fs,Qf,zw=I(()=>{"use strict";ut(),Sr(),fe(),Tw(),Ew(),Pw(),kw(),Fn(),Dw(),le(),Fs=(e,t)=>{let n=t.map(l=>`${l.unpackedShape.join(",")};${l.width}x${l.height}`).join("_"),s=e.name;return e.cacheHint&&(s+="["+e.cacheHint+"]"),s+=":"+n,s},Qf=class{constructor(e){this.session=e,this.packedTextureDataCache=new Map,this.unpackedTextureDataCache=new Map}calculateTextureWidthAndHeight(e,t){return Jf(this.session.layoutStrategy,e,t)}executeProgram(e,t){if(t.length<e.inputNames.length)throw new Error(`Input size mustn't be less than ${e.inputNames.length}.`);if(e.inputNames.length!==e.inputTypes.length)throw new Error("input names size does not match input types");let n=[];for(let o=0;o<e.inputNames.length;++o)n[o]=this.getOrCreateTextureData(t[o],e.inputTypes[o]);let s=Fs(e,n),l=this.session.programManager.getArtifact(s),u=l?l.programInfo:typeof e.get=="function"?e.get():e,d=rn(this.session.layoutStrategy,u.output.dims,u.output.textureType),p=this.createTextureData(d,u.output.type);return l||(l=this.session.programManager.build(u,n,p),this.session.programManager.setArtifact(s,l)),this.runProgram(l,n,p),p}run(e,t){return this.executeProgram(e,t).tensor}runProgram(e,t,n){for(let s=0;s<t.length;++s)if(!!t[s].isPacked!=(e.programInfo.inputTypes[s]===2))throw new Error(`input[${s}] property packed inconsistent`);if(!!n.isPacked!=(e.programInfo.output.textureType===2))throw new Error("output property packed inconsistent");this.session.programManager.run(e,t,n)}getOrCreateTextureData(e,t){let n=this.getTextureData(e.dataId,t===2);if(!n&&(n=this.getTextureData(e.dataId,t!==2),n))return t===2?this.pack(n):this.unpack(n);if(!n){let s=rn(this.session.layoutStrategy,e.dims,t);if(t===4){let l=e.dims;if(l.length===4){let u=[l[0],Math.ceil(l[1]*l[2]*l[3]/4)],d=rn(this.session.layoutStrategy,u,t),p=e.numberData;if(l[1]*l[2]*l[3]%4!==0){let o=l[0],r=l[1]*l[2]*l[3],i=Math.ceil(r*1/4)*4,a=o*i;p=new Float32Array(a);for(let c=0;c<o;++c){let h=c*r,f=c*i+c%1*r;p.set(e.numberData.subarray(h,h+r),f)}}return this.createTextureData(d,e.type,p,e,1)}}if(t===2){let l=aa(this.session.layoutStrategy,e.dims,1,[],{reverseWH:!0}),u=this.createTextureData(l,e.type,e.numberData,e,1);n=this.pack(u)}else n=this.createTextureData(s,e.type,e.numberData,e,1)}return n}createTextureDataFromLayoutBindTensor(e,t,n,s){return this.createTextureData(e,t,n,s,1)}createTextureData(e,t,n,s,l){Ie.verbose("InferenceHandler",`Creating TextureData: layout:[${JSON.stringify(e)}]`);let u=this.session.textureManager.createTextureFromLayout(t,e,n,l);return this.createTextureDataFromTexture(e,t,u,s)}reshapeUnpacked(e,t){let n=this.getOrCreateTextureData(e,0),s={channels:n.channels,height:n.height,width:n.width,shape:t.length!==0?t:[1],strides:ee.computeStrides(t),unpackedShape:t};return this.createTextureDataFromTexture(s,e.type,n.texture).tensor}reshapePacked(e,t){let n=this.getOrCreateTextureData(e,2);if(Iw(e.dims,t)){let p={channels:n.channels,height:n.height,width:n.width,shape:t.length!==0?t:[1],strides:ee.computeStrides(t),unpackedShape:t,isPacked:!0};return this.createTextureDataFromTexture(p,e.type,n.texture).tensor}let s=Rs(e.dims),l=Rs(t),u=this.reshapePacked(e,s),d=this.run(Wf(this,u,l),[u]);return this.reshapePacked(d,t)}cast(e,t){let n=this.getOrCreateTextureData(e,0);return this.createTextureDataFromTexture(n,t,n.texture).tensor}createTextureDataFromTexture(e,t,n,s,l){let u={...e,tensor:s||new Ue(e.unpackedShape,t,d=>this.readTexture(u),async d=>this.readTextureAsync(u),void 0,l),texture:n};return this.setTextureData(u.tensor.dataId,u,e.isPacked),u}getTextureData(e,t=!1){return this.session.isInitializer(e)?this.session.getTextureData(e,t):t?this.packedTextureDataCache.get(e):this.unpackedTextureDataCache.get(e)}setTextureData(e,t,n=!1){this.session.isInitializer(e)?this.session.setTextureData(e,t,n):(n?this.packedTextureDataCache:this.unpackedTextureDataCache).set(e,t)}isTextureLayoutCached(e,t=!1){return!!this.getTextureData(e.dataId,t)}dispose(){this.session.textureManager.clearActiveTextures(),this.packedTextureDataCache.forEach(e=>this.session.textureManager.releaseTexture(e)),this.packedTextureDataCache=new Map,this.unpackedTextureDataCache.forEach(e=>this.session.textureManager.releaseTexture(e)),this.unpackedTextureDataCache=new Map}readTexture(e){return e.isPacked?this.readTexture(this.unpack(e)):this.session.backend.glContext.isFloat32DownloadSupported?this.session.textureManager.readTexture(e,e.tensor.type,e.channels):this.session.textureManager.readUint8TextureAsFloat(ia(this,e))}async readTextureAsync(e){return e.isPacked?this.readTextureAsync(this.unpack(e)):this.session.backend.glContext.isFloat32DownloadSupported?this.session.textureManager.readTextureAsync(e,e.tensor.type,e.channels):this.session.textureManager.readUint8TextureAsFloat(ia(this,e))}pack(e){return this.executeProgram(Hf(this,e.tensor),[e.tensor])}unpack(e){return this.executeProgram(Kf(this,e.tensor),[e.tensor])}}}),Ls,ve,ze=I(()=>{"use strict";Ls=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},ve=e=>new Ls(e)}),gi,Yf,eg,Vs,Us,Nw=I(()=>{"use strict";ze(),$e(),le(),gi={name:"BatchNormalization",inputNames:["A","Scale","B","Mean","Variance"],inputTypes:[0,0,0,0,0]},Yf=(e,t,n)=>(Us(t),[e.run({...gi,cacheHint:n.cacheKey,get:()=>Vs(e,t,n)},t)]),eg=e=>{let t=e.attributes.getFloat("epsilon",1e-5),n=e.attributes.getFloat("momentum",.9),s=e.attributes.getInt("spatial",1);return ve({epsilon:t,momentum:n,spatial:s})},Vs=(e,t,n)=>{let s=se(e.session.backend.glContext.version),l=t[0].dims.length,[u,d]=e.calculateTextureWidthAndHeight(t[1].dims,0),p=`
  float process(int[${l}] indices) {
    vec2 position = offsetToCoords(indices[1], ${u}, ${d});
    float scale = getColorAsFloat(${s.texture2D}(Scale, position));
    float mean = getColorAsFloat(${s.texture2D}(Mean, position));
    float variance = getColorAsFloat(${s.texture2D}(Variance, position));
    float b = getColorAsFloat(${s.texture2D}(B, position));

    return scale * ( (_A(indices) - mean) / sqrt(variance + float(${n.epsilon})) ) + b;
  }`;return{...gi,output:{dims:t[0].dims,type:t[0].type,textureType:0},shaderSource:p}},Us=e=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs.");let t=e[0],n=e[1],s=e[2],l=e[3],u=e[4];if(t.dims.length<3||n.dims.length!==1||s.dims.length!==1||l.dims.length!==1||u.dims.length!==1)throw new Error("invalid input shape.");if(n.dims[0]!==t.dims[1]||s.dims[0]!==t.dims[1]||l.dims[0]!==t.dims[1]||u.dims[0]!==t.dims[1])throw new Error("invalid input shape.");if(t.type!=="float32"&&t.type!=="float64"||n.type!=="float32"&&n.type!=="float64"||s.type!=="float32"&&s.type!=="float64"||l.type!=="float32"&&l.type!=="float64"||u.type!=="float32"&&u.type!=="float64")throw new Error("invalid input tensor types.")}}),tg,Er,F,sa,rg,Bt=I(()=>{"use strict";tg=class{constructor(e,t,n,s){this.glContext=e,this.programInfo=t,this.inputTextureLayouts=n,this.outputTextureLayout=s}},Er=class{constructor(e){this.context=e}},F=class{constructor(e,t){this.routineBody=e,this.dependencies=t}},sa=class{constructor(e,t,n){this.name=e,n?this.dependencies=n:this.dependencies=[],t&&(this.routineBody=t)}addDependency(e){e&&this.dependencies.push(e)}},rg=class{static returnOrderedNodes(e){if(!e||e.length===0)return[];if(e.length===1)return e;let t=new Set,n=new Set,s=new Array;return this.createOrderedNodes(e,t,n,s),s}static createOrderedNodes(e,t,n,s){for(let l=0;l<e.length;++l)this.dfsTraverse(e[l],t,n,s)}static dfsTraverse(e,t,n,s){if(!e||n.has(e.name))return;if(t.has(e.name))throw new Error("Cyclic dependency detected. Can't topologically sort routines needed for shader.");t.add(e.name);let l=e.dependencies;if(l&&l.length>0)for(let u=0;u<l.length;++u)this.dfsTraverse(l[u],t,n,s);s.push(e),n.add(e.name),t.delete(e.name)}}});function Cw(){let e="add_";return{body:`
  float ${e}(float a, float b) {
    return a + b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 + v2;
  }
  `,name:e,type:0}}function Rw(){let e="div_";return{body:`
  float ${e}(float a, float b) {
    return a / b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 / v2;
  }
  `,name:e,type:0}}function Bw(){let e="mul_";return{body:`
  float ${e}(float a, float b) {
    return a * b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 * v2;
  }
  `,name:e,type:0}}function jw(){let e="sub_";return{body:`
  float ${e}(float a, float b) {
    return a - b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 - v2;
  }
  `,name:e,type:0}}function Mw(){let e="equal_";return{body:`
  float ${e}(float a, float b) {
    return float(a == b);
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return vec4(equal(v1, v2));
  }
  `,name:e,type:0}}function Fw(){let e="greater_";return{body:`
  float ${e}(float a, float b) {
    return float(a > b);
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return vec4( v1.r > v2.r ,
      v1.g > v2.g,
      v1.b > v2.b,
      v1.a > v2.a );
  }
  `,name:e,type:0}}function Lw(){let e="less_";return{body:`
  float ${e}(float a, float b) {
    return float(a < b);
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return vec4( v1.r < v2.r ,
                v1.g < v2.g,
                v1.b < v2.b,
                v1.a < v2.a );
  }
  `,name:e,type:0}}function Vw(){let e="and_";return{body:`
  float ${e}(float a, float b) {
    return float( bool(a) && bool(b) );
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    bvec4 b1 = bvec4(v1);
    bvec4 b2 = bvec4(v2);
    return vec4( b1.r && b2.r ,
                b1.g && b2.g,
                b1.b && b2.b,
                b1.a && b2.a );
  }
  `,name:e,type:0}}function Uw(){return{body:`
  float or_(float a, float b) {
    return float( bool(a) || bool(b) );
  }
  vec4 or_(vec4 v1, vec4 v2) {
    bvec4 b1 = bvec4(v1);
    bvec4 b2 = bvec4(v2);
    return vec4( b1.r || b2.r ,
                b1.g || b2.g,
                b1.b || b2.b,
                b1.a || b2.a );
  }
  `,name:"or_",type:0}}function qw(){let e="xor_";return{body:`
  float ${e}(float a, float b) {
    return float( bool(a) ^^ bool(b) );
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    bvec4 b1 = bvec4(v1);
    bvec4 b2 = bvec4(v2);
    return vec4( b1.r ^^ b2.r ,
                b1.g ^^ b2.g,
                b1.b ^^ b2.b,
                b1.a ^^ b2.a );
  }
  `,name:e,type:0}}function Gw(){return Ww("pow")}function Hw(){let e="prelu_";return{body:`
  float ${e}(float a, float b) {
    return a < 0.0 ? a * b: a;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return vec4(
      v1.r < 0.0 ? v1.r * v2.r: v1.r,
      v1.g < 0.0 ? v1.g * v2.g: v1.g,
      v1.b < 0.0 ? v1.b * v2.b: v1.b,
      v1.a < 0.0 ? v1.a * v2.a: v1.a
      );
  }
  `,name:e,type:0}}function Ww(e){let t=`${e}_`;return{body:`
  float ${t}(float a, float b) {
    return ${e}(a, b);
  }
  vec4 ${t}(vec4 v1, vec4 v2) {
    return ${e}(v1, v2);
  }
  `,name:t,type:0}}var Me,qs,ng,ig,og,ag,sg,ug,lg,dg,pg,cg,hg,fg,Kw=I(()=>{"use strict";fe(),Bt(),$e(),le(),Me=(e,t,n,s=t[0].type,l)=>{let u=e.session.pack?2:0;return{name:n.name,inputNames:["A","B"],inputTypes:[u,u],cacheHint:l,get:()=>qs(e,t,n,s)}},qs=(e,t,n,s=t[0].type)=>{let l=e.session.pack?2:0,u=!ee.areEqual(t[0].dims,t[1].dims),d=t[0].dims,p=e.session.pack;if(u){let i=ct.calcShape(t[0].dims,t[1].dims,!1);if(!i)throw new Error("Can't perform binary op on the given tensors");d=i;let a=d.length,c=t[0].dims.length!==0?t[0].dims.length:1,h=t[1].dims.length!==0?t[1].dims.length:1,f=t[0].dims.length!==0?"bcastIndices_A(indices, aindices);":"aindices[0] = 0;",g=t[1].dims.length!==0?"bcastIndices_B(indices, bindices);":"bindices[0] = 0;",b=se(e.session.backend.glContext.version),y=p?`
      ${n.body}
      void main() {
        vec4 a = getAAtOutCoords();
        vec4 b = getBAtOutCoords();
        vec4 result = ${n.name}(a, b);
        ${b.output} = result;
      }`:`
      ${n.body}
      float process(int indices[${a}]) {
        int aindices[${c}];
        int bindices[${h}];
        ${f}
        ${g}
        return ${n.name}(_A(aindices), _B(bindices));
      }`;return{name:n.name,inputNames:["A","B"],inputTypes:[l,l],output:{dims:d,type:s,textureType:l},shaderSource:y,hasMain:p}}let o=se(e.session.backend.glContext.version),r=`
    ${n.body}
    void main() {
      vec4 v1 = ${o.texture2D}(A, TexCoords);
      vec4 v2 = ${o.texture2D}(B, TexCoords);
      vec4 result = ${n.name}(v1, v2);
      ${o.output} = result;
    }
    `;return{name:n.name,inputNames:["A","B"],inputTypes:[l,l],output:{dims:t[0].dims,type:s,textureType:l},shaderSource:r,hasMain:!0}},ng=(e,t)=>[e.run(Me(e,t,Cw()),t)],ig=(e,t)=>[e.run(Me(e,t,Vw(),"bool"),t)],og=(e,t)=>[e.run(Me(e,t,Rw()),t)],ag=(e,t)=>[e.run(Me(e,t,Mw(),"bool"),t)],sg=(e,t)=>[e.run(Me(e,t,Fw(),"bool"),t)],ug=(e,t)=>[e.run(Me(e,t,Lw(),"bool"),t)],lg=(e,t)=>[e.run(Me(e,t,Bw()),t)],dg=(e,t)=>[e.run(Me(e,t,Uw(),"bool"),t)],pg=(e,t)=>[e.run(Me(e,t,Gw()),t)],cg=(e,t)=>[e.run(Me(e,t,Hw()),t)],hg=(e,t)=>[e.run(Me(e,t,jw()),t)],fg=(e,t)=>[e.run(Me(e,t,qw(),"bool"),t)]}),gg,mg,Gs,Xw=I(()=>{"use strict";fe(),gg=(e,t,n)=>(Gs(t),[e.cast(t[0],n)]),mg=e=>Le.tensorDataTypeFromProto(e.attributes.getInt("to")),Gs=e=>{if(!e||e.length!==1)throw new Error("Cast requires 1 input.");if(e[0].type==="string")throw new Error("Invalid input type.")}}),Hs,Ws,bg,Nr,Zw=I(()=>{"use strict";$e(),le(),yt(),Or(),Hs=(e,t)=>({name:"Concat (packed)",inputNames:Array.from({length:e},(n,s)=>`X${s}`),inputTypes:Array(e).fill(2),cacheHint:t}),Ws=(e,t,n,s)=>{let l=n[0].dims.slice();if(s>=l.length||s<-1*l.length)throw new Error("axis specified for concat doesn't match input dimensionality");s<0&&(s=l.length+s);let u=l.slice(0);for(let x=1;x<n.length;x++){let $=n[x].dims.slice();for(let T=0;T<l.length;T++)if(T===s)u[s]+=$[T];else if(l[T]!==$[T])throw new Error("non concat dimensions must match")}let d=u.length,p=Ga("coords",d),o=Ct(d),r=fn(),i=n.map(x=>x.dims),a=xr(d),c=new Array(i.length-1);c[0]=i[0][s];for(let x=1;x<c.length;x++)c[x]=c[x-1]+i[x][s];let h=a[s],f=a.slice(-2),g=a.join(),b=`if (${h} < ${c[0]}) {
        return getChannel(
            getX0(${g}), vec2(${f.join()}));
        }`;for(let x=1;x<c.length;x++){let $=c[x-1];b+=`
            if (${h} < ${c[x]}  && ${h} >= ${c[x-1]}) {
              return getChannel(
                getX${x}(${Nr(a,h,$)}),
                vec2(${Nr(f,h,$)}));
            }`}let y=c.length,m=c[c.length-1];b+=`
            return getChannel(
              getX${y}(${Nr(a,h,m)}),
              vec2(${Nr(f,h,m)}));`;let v=se(e.session.backend.glContext.version),w=`
          ${r}
          float getValue(${a.map(x=>"int "+x)}) {
            ${b}
          }

          void main() {
            ${o} coords = getOutputCoords();
            int lastDim = coords.${a[d-1]};
            coords.${a[d-1]} = coords.${a[d-2]};
            coords.${a[d-2]} = lastDim;

            vec4 result = vec4(getValue(${p}), 0., 0., 0.);

            ${p[d-1]} = ${p[d-1]} + 1;
            if (${p[d-1]} < ${u[d-1]}) {
              result.g = getValue(${p});
            }

            ${p[d-2]} = ${p[d-2]} + 1;
            if (${p[d-2]} < ${u[d-2]}) {
              result.a = getValue(${p});
            }

            ${p[d-1]} = ${p[d-1]} - 1;
            if (${p[d-2]} < ${u[d-2]} &&
                ${p[d-1]} < ${u[d-1]}) {
              result.b = getValue(${p});
            }
            ${v.output} = result;
          }
        `;return{...t,output:{dims:u,type:n[0].type,textureType:2},shaderSource:w,hasMain:!0}},bg=(e,t,n)=>{let s=Hs(t.length,n.cacheKey);return{...s,get:()=>Ws(e,s,t,n.axis)}},Nr=(e,t,n)=>{let s=e.indexOf(t);return e.map((l,u)=>u===s?`${l} - ${n}`:l).join()}}),yg,Ks,Xs,Zs,mi,Js,Qs,Ys,_g,eu,Jw=I(()=>{"use strict";ze(),le(),Zw(),yg=(e,t,n)=>(eu(t),e.session.pack&&t[0].dims.length>1?[e.run(bg(e,t,n),t)]:[e.run(Zs(e,t,n),t)]),Ks=(e,t)=>({name:"Concat",inputNames:Array.from({length:e},(n,s)=>`X${s}`),inputTypes:Array(e).fill(0),cacheHint:t}),Xs=(e,t,n,s)=>{let l=n[0].dims.slice();if(s>=l.length||s<-1*l.length)throw new Error("axis specified for concat doesn't match input dimensionality");s<0&&(s=l.length+s);let u=l.slice(0);for(let h=1;h<n.length;h++){let f=n[h].dims.slice();for(let g=0;g<l.length;g++)if(g===s)u[s]+=f[g];else if(l[g]!==f[g])throw new Error("non concat dimensions must match")}let d=u.length,p=new Array(n.length),o=0;for(let h=0;h<p.length;++h)o+=n[h].dims[s],p[h]=o;let r="";n.length<5?r=mi(p):r=Js(p);let i=Qs(n.length,d),a=Ys(p),c=`
        ${i}
        ${a}
        ${r}
        float process(int indices[${d}]) {
          int textureIndex = getTextureWhereDataResides (indices[${s}]);

          if(textureIndex != 0) {
            indices[${s}] = indices[${s}] - int(getSizeInConcatAxisValueFromIndex(textureIndex-int(1)));
          }

          return fetchDataFromCorrectTexture(textureIndex, indices);
        }`;return{...t,output:{dims:u,type:n[0].type,textureType:0},shaderSource:c}},Zs=(e,t,n)=>{let s=Ks(t.length,n.cacheKey);return{...s,get:()=>Xs(e,s,t,n.axis)}},mi=e=>`int getTextureWhereDataResides(int index) {
      ${e.map((t,n)=>`if(index<${t}) {return ${n};}
`).join("")}
    }`,Js=e=>mi(e),Qs=(e,t)=>{let n=[`float fetchDataFromCorrectTexture(int textureIndex, int indices[${t}]) {`];for(let s=0;s<e;++s)s===0?n.push(`	if (textureIndex == ${s}) { return _X${s}(indices); }`):s===e-1?n.push(`	else { return _X${s}(indices); }`):n.push(`	else if (textureIndex == ${s}) { return _X${s}(indices); }`);return n.push("	}"),n.join(`
`)},Ys=e=>{let t=["int getSizeInConcatAxisValueFromIndex(int index) {"];for(let n=0;n<e.length;++n)n===0?t.push(`	if (index == ${n}) { return ${e[n]}; }`):n===e.length-1?t.push(`	else { return ${e[n]}; }`):t.push(`	else if (index == ${n}) { return ${e[n]}; }`);return t.push("	}"),t.join(`
`)},_g=e=>ve({axis:e.attributes.getInt("axis")}),eu=e=>{if(!e||e.length<1)throw new Error("too few inputs");let t=e[0].type,n=e[0].dims.length;if(t==="string")throw new Error("string tensor is not supported yet");for(let s of e){if(s.type!==t)throw new Error("input tensors should be one type");if(s.dims.length!==n)throw new Error("input tensors should have the same shape")}}});function Qw(){return Ye("abs")}function Yw(){return Ye("acos")}function e1(){return Ye("asin")}function t1(){return Ye("atan")}function r1(){return Ye("ceil")}function n1(){return Ye("cos")}function i1(e){return{body:`
  const float alpha = float(${e});

  float elu_(float a) {
    return a >= 0.0 ? a: (exp(a) - 1.0) * alpha;
  }
  vec4 elu_(vec4 v) {
    return vec4(elu_(v.x), elu_(v.y), elu_(v.z), elu_(v.w));
  }
  `,name:"elu",type:0}}function o1(){return Ye("exp")}function a1(){return Ye("floor")}function vg(e,t){let n="clip";return{body:`
  const float min = float(${e});
  const float max = float(${t});

  float ${n}_(float a) {
    return clamp(a, min, max);
  }
  vec4 ${n}_(vec4 v) {
    return clamp(v, min, max);
  }
  `,name:n,type:0}}function s1(){let e="indentity";return{body:`
  float ${e}_(float a) {
    return a;
  }
  vec4 ${e}_(vec4 v) {
    return v;
  }
  `,name:e,type:0}}function u1(e){let t="leakyRelu";return{body:`
  const float alpha = float(${e});

  float ${t}_(float a) {
    return a < 0.0 ? a * alpha : a;
  }
  vec4 ${t}_(vec4 v) {
    return vec4(${t}_(v.x), ${t}_(v.y), ${t}_(v.z), ${t}_(v.w));
  }
  `,name:t,type:0}}function l1(){return Ye("log")}function d1(){return{body:`
  float neg_(float a) {
    return -a;
  }
  vec4 neg_(vec4 v) {
    return -v;
  }
  `,name:"neg",type:0}}function p1(){return{body:`
  float not_(float a) {
    return float( ! bool(a) );
  }
  bool not_(bool a) {
    return !a;
  }
  vec4 not_(vec4 v) {
    return vec4(!bool(v.x), !bool(v.y), !bool(v.z), !bool(v.w));
  }
  bvec4 not_(bvec4 v) {
    return bvec4(!v.x, !v.y, !v.z, !v.w);
  }
  `,name:"not",type:0}}function c1(){return Ye("sin")}function wg(){let e="relu";return{body:`
  float ${e}_(float a) {
    return max( a, 0.0 );
  }
  vec4 ${e}_(vec4 v) {
    return max( v, 0.0 );
  }
  `,name:e,type:0}}function xg(){let e="sigmoid";return{body:`
  float ${e}_(float a) {
    return 1.0 / (1.0 + exp(-a));
  }
  vec4 ${e}_(vec4 v) {
    return 1.0 / (1.0 + exp(-v));
  }
  `,name:e,type:0}}function h1(){return Ye("sqrt")}function f1(){return Ye("tan")}function g1(){let e="tanh";return{body:`
  float ${e}_(float a) {
    a = clamp(a, -10., 10.);
    a = exp(2.*a);
    return (a - 1.) / (a + 1.);
  }
  vec4 ${e}_(vec4 v) {
    v = clamp(v, -10., 10.);
    v = exp(2.*v);
    return (v - 1.) / (v + 1.);
  }
  `,name:e,type:0}}function Ye(e){return{body:`
  float ${e}_(float a) {
    return ${e}(a);
  }
  vec4 ${e}_(vec4 v) {
    return ${e}(v);
  }
  `,name:e,type:0}}var tu,Te,$g,Tg,Ig,Sg,ua,Og,Eg,ru,Pg,Ag,kg,Dg,zg,Ng,la,Cg,Rg,Bg,jg,Mg,Fg,Lg,Vg,Ug,qg,Gg,Hg=I(()=>{"use strict";ze(),fe(),Bt(),$e(),le(),tu=(e,t,n,s)=>{let l=e.session.pack?2:0,u=se(e.session.backend.glContext.version);return{...t,output:{dims:n.dims,type:n.type,textureType:l},shaderSource:`
     ${s.body}
     void main() {
       vec4 v = ${u.texture2D}(A, TexCoords);
       v = ${s.name}_(v);
       ${u.output} = v;
     }
     `,hasMain:!0}},Te=(e,t,n,s)=>{let l=e.session.pack?2:0,u={name:n.name,inputTypes:[l],inputNames:["A"],cacheHint:s};return{...u,get:()=>tu(e,u,t,n)}},$g=(e,t)=>[e.run(Te(e,t[0],Qw()),t)],Tg=(e,t)=>[e.run(Te(e,t[0],Yw()),t)],Ig=(e,t)=>[e.run(Te(e,t[0],e1()),t)],Sg=(e,t)=>[e.run(Te(e,t[0],t1()),t)],ua=(e,t,n)=>[e.run(Te(e,t[0],vg(n.min,n.max),n.cacheKey),t)],Og=e=>ve({min:e.attributes.getFloat("min",un),max:e.attributes.getFloat("max",ln)}),Eg=(e,t)=>{let n=ru(e,t);return ua(e,[t[0]],n)},ru=(e,t)=>{if(t.length>=3&&(!e.session.isInitializer(t[1].dataId)||!e.session.isInitializer(t[2].dataId)))throw new Error("dynamic clip attributes are not allowed");let n=t.length>=3?t[1].numberData[0]:un,s=t.length>=3?t[2].numberData[0]:ln;return ve({min:n,max:s})},Pg=(e,t)=>[e.run(Te(e,t[0],r1()),t)],Ag=(e,t)=>[e.run(Te(e,t[0],n1()),t)],kg=(e,t,n)=>[e.run(Te(e,t[0],i1(n.alpha),n.cacheKey),t)],Dg=e=>ve({alpha:e.attributes.getFloat("alpha",1)}),zg=(e,t)=>[e.run(Te(e,t[0],o1()),t)],Ng=(e,t)=>[e.run(Te(e,t[0],a1()),t)],la=(e,t)=>[e.run(Te(e,t[0],s1()),t)],Cg=(e,t,n)=>[e.run(Te(e,t[0],u1(n.alpha),n.cacheKey),t)],Rg=e=>ve({alpha:e.attributes.getFloat("alpha",.01)}),Bg=(e,t)=>[e.run(Te(e,t[0],l1()),t)],jg=(e,t)=>[e.run(Te(e,t[0],d1()),t)],Mg=(e,t)=>[e.run(Te(e,t[0],p1()),t)],Fg=(e,t)=>[e.run(Te(e,t[0],wg()),t)],Lg=(e,t)=>[e.run(Te(e,t[0],xg()),t)],Vg=(e,t)=>[e.run(Te(e,t[0],c1()),t)],Ug=(e,t)=>[e.run(Te(e,t[0],h1()),t)],qg=(e,t)=>[e.run(Te(e,t[0],f1()),t)],Gg=(e,t)=>[e.run(Te(e,t[0],g1()),t)]});function gn(e){let t;switch(e.activation){case"Relu":t=wg();break;case"Sigmoid":t=xg();break;case"Clip":t=vg(e.clipMin,e.clipMax);break;default:return{activationFunction:"",applyActivation:""}}let n=t.name,s=t.body,l=`value = ${n}_(value);`;return{activationFunction:s,applyActivation:l}}var ei,Pr=I(()=>{"use strict";fe(),Hg(),ei=e=>{let t=e.getString("activation","");if(t==="Clip"){let[n,s]=e.getFloats("activation_params",[un,ln]);return{activation:t,clipMax:s,clipMin:n,activationCacheKey:`${t}:${n},${s}`}}return{activation:t,activationCacheKey:t}}}),nu,iu,Wg,m1=I(()=>{"use strict";ut(),$e(),le(),Ka(),Pr(),nu=(e,t)=>({name:"GroupedConv",inputNames:e?["X","W","Bias"]:["X","W"],inputTypes:e?[0,0,0]:[0,0],cacheHint:t}),iu=(e,t,n,s)=>{let l=t.length>2?"value += getBias(output_channel);":"",u=t[0].dims.slice(),d=t[1].dims.slice(),p=d[0]/s.group;Ie.verbose("GroupedConv",`autpPad:${s.autoPad}, dilations:${s.dilations}, group:${s.group}, kernelShape:${s.kernelShape}, pads:${s.pads}, strides:${s.strides}`);let o=nn(u,d,s.dilations,s.pads,s.strides),r=se(e.session.backend.glContext.version),{activationFunction:i,applyActivation:a}=gn(s),c=`
  const ivec2 strides = ivec2(${s.strides[0]}, ${s.strides[1]});
  const ivec2 pads = ivec2(${s.pads[0]}, ${s.pads[1]});
  ${i}
  void main() {
    ivec4 coords = getOutputCoords();
    int batch = coords.x;
    int output_channel = coords.y;
    ivec2 xRCCorner = coords.zw * strides - pads;
    int group_id = output_channel / ${p};

    float value = 0.0;
    for (int wInChannel = 0; wInChannel < ${d[1]}; wInChannel++) {
      int input_channel = group_id * ${d[1]} + wInChannel;
      for (int wHeight = 0; wHeight < ${d[2]}; wHeight++) {
        int xHeight = xRCCorner.x + wHeight * ${s.dilations[0]};

        if (xHeight < 0 || xHeight >= ${u[2]}) {
          continue;
        }

        for (int wWidth = 0; wWidth < ${d[3]}; wWidth++) {
          int xWidth = xRCCorner.y + wWidth * ${s.dilations[1]};
          if (xWidth < 0 || xWidth >= ${u[3]}) {
            continue;
          }

          float xVal = getX(batch, input_channel, xWidth, xHeight);
          float wVal = getW(output_channel, wInChannel, wWidth, wHeight);
          value += xVal*wVal;
        }
      }
    }
    ${l}
    ${a}
    ${r.output} = vec4(value, .0, .0, .0);
  }
`;return{...n,output:{dims:o,type:t[0].type,textureType:0},shaderSource:c,hasMain:!0}},Wg=(e,t,n)=>{let s=nu(t.length>2,n.cacheKey);return{...s,get:()=>iu(e,t,s,n)}}}),ou,au,Kg,b1=I(()=>{"use strict";$e(),le(),Or(),ou=e=>({name:"Im2Col (packed)",inputNames:["A"],inputTypes:[2],cacheHint:e}),au=(e,t,n,s,l,u)=>{let d=n.dims,p=s.dims,o=2,r=3,i=l.length,a=[p[1]*p[2]*p[3],l[2]*l[3]],c=p[2]*p[3],h=fn(),f=se(e.session.backend.glContext.version),g="";for(let y=0;y<=1;y++)for(let m=0;m<=1;m++)g+=`
            blockIndex = rc.x + ${m};
            pos = rc.y + ${y};

            if(blockIndex < ${a[1]} && pos < ${a[0]}) {
              offsetY = int(blockIndex / (${l[i-1]})) * ${u.strides[0]} -
                ${u.pads[0]};
              d0 = offsetY + ${u.dilations[0]} * (imod(pos, ${c}) / ${p[2]});

              if(d0 < ${d[o]} && d0 >= 0) {
                offsetX = imod(blockIndex, ${l[i-1]}) * ${u.strides[1]} -
                  ${u.pads[1]};
                d1 = offsetX + ${u.dilations[1]} * imod(imod(pos, ${c}), ${p[2]});

                if(d1 < ${d[r]} && d1 >= 0) {

                  ch = int(float(pos)/ ${c}.);
                    innerDims = vec2(d0, d1);
                    result[${y*2+m}] = getChannel(
                      getA(0, ch, int(innerDims.x),
                      int(innerDims.y)), innerDims);
                }
              }
            }

          `;let b=`
      ${h}

      void main() {
        ivec2 rc = getOutputCoords();
          vec4 result = vec4(0.0);
          int blockIndex, pos, offsetY, d0, offsetX, d1, ch;
          vec2 innerDims;
          ${g}
          ${f.output} = result;
      }
            `;return{...t,output:{dims:a,type:n.type,textureType:2},shaderSource:b,hasMain:!0}},Kg=(e,t,n,s,l)=>{let u=ou(l.cacheKey);return{...u,get:()=>au(e,u,t,n,s,l)}}});function y1(e,t,n){let s=t[0].dims,l=t[1].dims,u=ct.calcShape(s,l,!0);if(!u)throw new Error("Can't use matmul on the given tensors");let d=Ct(u.length),p=xr(),{activationFunction:o,applyActivation:r}=gn(n),i=t.length>2,a=i?"value += getBiasForMatmul();":"",c=i?`${Zg(d,p,t[2].dims,u,!1)}`:"",h=u.length,f=s.length,g=l.length,b=s[s.length-1],y=`
    ${o}
    ${c}
    float process(int indices[${h}]) {
        int a[${f}];
        int b[${g}];
        bcastMatmulIndices_A(indices, a);
        bcastMatmulIndices_B(indices, b);

        float value;
        for (int k=0; k<${b}; ++k) {
            a[${f-1}] = k;
            b[${g-2}] = k;
            value += _A(a) * _B(b);
        }
        ${a}
        ${r}
        return value;
    }`;return{...e,output:{dims:u,type:t[0].type,textureType:0},shaderSource:y}}function Xg(e,t){let n=Yg(e.length>2,t.activationCacheKey);return{...n,get:()=>y1(n,e,t)}}function Zg(e,t,n,s,l){let u="",d=n.length,p=s.length,o=p-d;p<2&&d>0?u="coords":u=n.map((c,h)=>`coords.${t[h+o]}`).join(", ");let r=ct.getBroadcastDims(n,s).map(c=>`coords.${t[c+o]} = 0;`).join(`
`),i=ee.size(n)===1,a="vec4(outputValue.xx, outputValue.yy)";return i&&(a="vec4(outputValue.x)"),l?`
vec4 getBiasForMatmul() {
  ${e} coords = getOutputCoords();
  ${r}
  vec4 outputValue = getBias(${u});
  return ${a};
}`:`
float getBiasForMatmul() {
  ${e} coords = getOutputCoords();
  ${r}
  return getBias(coords.x);
}`}var Jg,Qg,Yg,su,Ha=I(()=>{"use strict";fe(),le(),yt(),Pr(),em(),Jg=(e,t,n)=>(su(t),e.session.pack?[e.run(Wa(e,t,n),t)]:[e.run(Xg(t,n),t)]),Qg=e=>ei(e.attributes),Yg=(e,t)=>({name:"MatMul",inputNames:e?["A","B","Bias"]:["A","B"],inputTypes:e?[0,0,0]:[0,0],cacheHint:t}),su=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.");if(e[0].type!=="float32"&&e[0].type!=="float64"||e[1].type!=="float32"&&e[1].type!=="float64")throw new Error("inputs should be float type");if(e[0].type!==e[1].type)throw new Error("inputs types should match")}});function _1(e,t,n,s){let l=[],u=[],d=n[0].dims,p=n[1].dims,o=d.length,r=p.length,i=s.length,a=i-o,c=i-r;l=d.map((m,v)=>`coords.${t[v+a]}`),l[o-1]="i*2",l.join(", "),u=p.map((m,v)=>`coords.${t[v+c]}`),u[r-2]="i*2",u.join(", ");let h=ct.getBroadcastDims(d,s),f=ct.getBroadcastDims(p,s),g=h.map(m=>`coords.${t[m+a]} = 0;`).join(`
`),b=f.map(m=>`coords.${t[m+c]} = 0;`).join(`
`),y=`int lastDim = coords.${t[i-1]};
  coords.${t[i-1]} = coords.${t[i-2]};
  coords.${t[i-2]} = lastDim;`;return`
vec4 getAAtOutCoordsMatmul(int i) {
  ${e} coords = getOutputCoords();
  ${y}
  ${g}
  vec4 outputValue = getA(${l});
  return outputValue;
}

vec4 getBAtOutCoordsMatmul(int i) {
  ${e} coords = getOutputCoords();
  ${y}
  ${b}
  vec4 outputValue = getB(${u});
  return outputValue;
}`}function v1(e,t){let n="";for(let s=0;s<t-2;s++)n+=`rc.${e[s]}, `;return n+=`rc.${e[t-2]}, i*2`,n}function w1(e,t){let n="";for(let s=0;s<t-2;s++)n+=`rc.${e[s]}, `;return n+=`i*2, rc.${e[t-1]}`,n}var uu,lu,Wa,em=I(()=>{"use strict";fe(),$e(),le(),yt(),Pr(),Ha(),uu=(e,t)=>({name:"MatMul (packed)",inputNames:e?["A","B","Bias"]:["A","B"],inputTypes:e?[2,2,2]:[2,2],cacheHint:t}),lu=(e,t,n,s)=>{let l=n.length>2,u=l?"value += getBiasForMatmul();":"",d=n[0].dims,p=n[1].dims,o=ct.calcShape(d,p,!0),r=!ee.areEqual(n[0].dims,n[1].dims);if(!o)throw new Error("Can't use matmul on the given tensors");let i=d[d.length-1],a=Math.ceil(i/2),c=d.length,h=p.length,f=se(e.session.backend.glContext.version),g=Ct(o.length),b=o.length,y=xr(),{activationFunction:m,applyActivation:v}=gn(s),w=l?`${Zg(g,y,n[2].dims,o,!0)}`:"",x=r?`${_1(g,y,n,o)}`:"",$=r?"getAAtOutCoordsMatmul(i)":`getA(${v1(y,c)})`,T=r?"getBAtOutCoordsMatmul(i)":`getB(${w1(y,h)})`,P=r?"":`${g} rc =
          getOutputCoords(); int lastDim = rc.${y[b-1]}; rc.${y[b-1]} =
          rc.${y[b-2]}; rc.${y[b-2]} = lastDim;
      `,D=`
            ${x}
            ${w}
            ${m}
            void main() {
              ${P}

              vec4 value = vec4(0);
              for (int i = 0; i < ${a}; i++) {
                vec4 a = ${$};
                vec4 b = ${T};

                value += (a.rrbb * b.rgrg);
                value += (a.ggaa * b.baba);
              }
              ${u}
              ${v}
              ${f.output} = value;
            }`;return{...t,output:{dims:o,type:n[0].type,textureType:2},shaderSource:D,hasMain:!0}},Wa=(e,t,n)=>{let s=uu(t.length>2,n.activationCacheKey);return{...s,get:()=>lu(e,s,t,n)}}}),tm,x1=I(()=>{"use strict";Ka(),b1(),em(),tm=(e,t,n)=>{let s=t[0].dims,l=t[1].dims,u=nn(s,l,n.dilations,n.pads,n.strides),d=e.run(Kg(e,t[0],t[1],u,n),[t[0]]),p=e.reshapePacked(t[1],[l[0],l[1]*l[2]*l[3]]),o=t.length===3?[p,d,t[2]]:[p,d],r=e.run(Wa(e,o,n),o);return e.reshapePacked(r,u)}}),du,pu,rm,da,nm=I(()=>{"use strict";le(),du=e=>({name:"Im2Col",inputNames:["X"],inputTypes:[0],cacheHint:e}),pu=(e,t,n,s,l,u)=>{let d=n.dims,p=s.dims,o=l.length,r=da(d,p,l,4),i=`
        const int XC = ${d[1]};
        const int XH = ${d[2]};
        const int XW = ${d[3]};
        const int KH = ${u.kernelShape[0]};
        const int KW = ${u.kernelShape[1]};
        const int dilationH = ${u.dilations[0]};
        const int dilationW = ${u.dilations[1]};
        const int strideH = ${u.strides[0]};
        const int strideW = ${u.strides[1]};
        const int padH = ${u.pads[0]};
        const int padW = ${u.pads[1]};
        const int KHKW = KH*KW;
        const int XCKHKW = XC * KHKW;
        const int outputChannels = 4;
        vec4 process(int indices[${o}]) {
          int b  = indices[0]; // batch size
          int oh = indices[1] * strideH - padH; //output height
          int ow = indices[2] * strideW - padW; //output width
          int p = indices[3] * outputChannels; //patch
          vec4 value = vec4(0.0);
          for(int i=0; i < outputChannels; ++i) {
            if(p < XCKHKW) {
              int patchC = p / KHKW;
              int patchH = (p - patchC*KHKW) / KW;
              int patchW = (p - patchC*KHKW) - patchH * KW;
              int xh2 = oh + patchH * dilationH;
              int xw2 = ow + patchW * dilationW;
              int x[${d.length}];
              x[0] = b;
              x[1] = patchC;
              x[2] = xh2;
              x[3] = xw2;
              if(xh2 >= 0 &&
                  xh2 < XH &&
                  xw2 >= 0 &&
                  xw2 < XW) {
                value[i] = _X(x);
              }
            }
            ++p;
          }
          return value;
        }
        `;return{...t,output:{dims:r,type:n.type,textureType:4},shaderSource:i}},rm=(e,t,n,s,l)=>{let u=du(l.cacheKey);return{...u,get:()=>pu(e,u,t,n,s,l)}},da=(e,t,n,s=4)=>[n[0],n[2],n[3],Math.ceil(e[1]*t[2]*t[3]/s)]}),cu,hu,im,$1=I(()=>{"use strict";fe(),$e(),le(),Pr(),nm(),cu=(e,t)=>({name:"ConvDotProduct",inputNames:e?["Im2Col","K","B"]:["Im2Col","K"],inputTypes:e?[0,4,0]:[0,4],cacheKey:t.activationCacheKey}),hu=(e,t,n,s,l)=>{let u=n[0].dims,d=n[1].dims,p=[d[0],Math.ceil(u[1]*d[2]*d[3]/4)],o=da(u,d,s),[r,i]=e.calculateTextureWidthAndHeight(p,4),a=ee.computeStrides(o),[c,h]=e.calculateTextureWidthAndHeight(o,4),f=s.length,g=n.length<3?"0.0":"_B(b)",b=Math.ceil(u[1]*d[2]*d[3]/4),{activationFunction:y,applyActivation:m}=gn(l),v=se(e.session.backend.glContext.version),w=`
${y}
float process(int indices[${f}]) {
  int b[1];
  b[0] = indices[1];
  int im2col[4];
  im2col[0] = indices[0];
  im2col[1] = indices[2];
  im2col[2] = indices[3];
  int im2colOffset = im2col[0] * ${a[0]} + im2col[1] * ${a[1]} + im2col[2] * ${a[2]};
  int kernelOffset = indices[1] * ${p[1]};
  float value = ${g};
  for (int i = 0; i < ${b}; ++i) {
    vec2 im2colCoords = offsetToCoords(im2colOffset, ${c}, ${h});
    vec2 kernelCoords = offsetToCoords(kernelOffset, ${r}, ${i});
    value += dot(${v.texture2D}(Im2Col, im2colCoords), ${v.texture2D}(K, kernelCoords));
    ++im2colOffset;
    ++kernelOffset;
  }
  ${m}
  return value;
}`;return{...t,output:{dims:s,type:n[0].type,textureType:0},shaderSource:w}},im=(e,t,n,s)=>{let l=cu(t.length>2,s);return{...l,get:()=>hu(e,l,t,n,s)}}}),nn,pa,fu,gu,mu,bu,ca,yu,Ka=I(()=>{"use strict";ze(),fe(),m1(),x1(),$1(),Pr(),nm(),Ha(),nn=(e,t,n,s,l)=>{let u=e[0],d=e.slice(2),p=d.length,o=t[0],r=t.slice(2).map((a,c)=>a+(a-1)*(n[c]-1)),i=d.map((a,c)=>a+s[c]+s[c+p]).map((a,c)=>Math.floor((a-r[c]+l[c])/l[c]));return[u,o].concat(...i)},pa=(e,t,n)=>(yu(t,n),fu(e,t,n)),fu=(e,t,n)=>{let s=bu(n,t),l=e.session.pack,u=s.kernelShape[0]===1&&s.kernelShape[1]===1;return s.group>1?[e.run(Wg(e,t,s),t)]:u&&l?[gu(e,t,s)]:l&&t[0].dims.length===4&&t[0].dims[0]===1&&!u?[tm(e,t,s)]:[mu(e,t,s)]},gu=(e,t,n)=>{let s=t[0].dims,l=t[1].dims,u=nn(s,l,n.dilations,n.pads,n.strides),d=e.reshapeUnpacked(t[0],[s[1],s[2]*s[3]]),p=e.reshapeUnpacked(t[1],[l[0],l[1]]),o=t.length>2?[p,d,t[2]]:[p,d],r=e.run(Xg(o,n),o);return e.reshapeUnpacked(r,u)},mu=(e,t,n)=>{let s=t[0].dims,l=t[1].dims,u=nn(s,l,n.dilations,n.pads,n.strides),d=e.run(rm(e,t[0],t[1],u,n),[t[0]]),p=t.length===3?[d,t[1],t[2]]:[d,t[1]];return e.run(im(e,t,u,n),p)},bu=(e,t)=>{let n=e.kernelShape.slice();if(e.kernelShape.length===0)for(let u=2;u<t[1].dims.length;++u)n.push(t[1].dims[u]);let s=e.pads.slice();Mn.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,n,s,e.autoPad);let l=Object.assign({},e);return Object.assign(l,{kernelShape:n,pads:s,cacheKey:e.cacheKey}),l},ca=e=>{let t=e.attributes,n=ei(t),s=t.getString("auto_pad","NOTSET"),l=t.getInts("dilations",[1,1]),u=t.getInt("group",1),d=t.getInts("kernel_shape",[]),p=t.getInts("pads",[0,0,0,0]),o=t.getInts("strides",[1,1]);return ve({autoPad:s,dilations:l,group:u,kernelShape:d,pads:p,strides:o,...n})},yu=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4||e[1].dims.length!==4)throw new Error("currently only support 2-dimensional conv");let n=e[0].dims[1],s=e[1].dims[1]*t.group;if(n!==s)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let l=e[0].dims.length-2;if(t.dilations.length!==l)throw new Error(`dilations should be ${l}D`);if(t.strides.length!==l)throw new Error(`strides should be ${l}D`);if(t.pads.length!==l*2)throw new Error(`pads should be ${l*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(e[0].type!=="float32"||e[1].type!=="float32")throw new Error("Conv input(X,W) should be float tensor");if(e.length===3&&e[2].type!=="float32")throw new Error("Conv input(bias) should be float tensor")}}),_u,vu,wu,om,xu,$u,Tu,Iu,Su,Ou,am,Eu,T1=I(()=>{"use strict";ze(),$e(),le(),Pr(),_u=(e,t,n,s,l,u)=>(e-1)*t+n+(s-1)*l+1-u,vu=(e,t,n,s,l)=>{let u=Math.floor(e/2);t==="SAME_UPPER"?(n[s]=u,n[l]=e-u):t==="SAME_LOWER"&&(n[s]=e-u,n[l]=u)},wu=(e,t,n,s,l,u,d,p)=>{let o=e.length-2,r=p.length===0;for(let i=0;i<o;++i){let a=r?e[i+2]*u[i]:p[i],c=_u(e[i+2],u[i],l[i],t[i],n[i],a);vu(c,s,l,i,i+o),r&&p.push(u[i]*(e[i+2]-1)+d[i]+(t[i]-1)*n[i]+1-l[i]-l[i+o])}},om=(e,t,n)=>(Eu(t,n),xu(e,t,n)),xu=(e,t,n)=>{let s=Ou(n,t);return[Su(e,t,s)]},$u=(e,t)=>({name:"ConvTranspose",inputNames:e?["X","W","B"]:["X","W"],inputTypes:e?[0,0,0]:[0,0],cacheHint:t}),Tu=(e,t,n,s)=>{let l=t.length>2?"getB(output_channel)":"0.0",u=t[0].dims,d=t[1].dims,p=d[1],o=d[0]/s.group,r=[t[0].dims[0],t[1].dims[1]*s.group,...s.outputShape],i=se(e.session.backend.glContext.version),{activationFunction:a,applyActivation:c}=gn(s),h=`
  const ivec2 strides = ivec2(${s.strides[0]}, ${s.strides[1]});
  const ivec2 pads = ivec2(${s.pads[0]}, ${s.pads[1]});
  ${a}
  void main() {
    ivec4 coords = getOutputCoords();
    int batch = coords.x;
    int output_channel = coords.y;

    ivec2 loc = coords.zw + pads;

    int group_id = output_channel / ${p};
    int wOutChannel = output_channel - group_id * ${p};

    float value = ${l};
    for (int inChannelOffset = 0; inChannelOffset < ${o}; inChannelOffset++) {
      int input_channel = group_id * ${o} + inChannelOffset;
      for (int wWOff = 0; wWOff < ${d[2]}; wWOff++) {
        for (int wHOff = 0; wHOff < ${d[3]}; wHOff++) {
          ivec2 wOff = ivec2(wWOff * ${s.dilations[0]}, wHOff * ${s.dilations[1]});
          ivec2 wLoc = loc - wOff;
          ivec2 wLocIn = wLoc / strides;
          if (
            wLocIn * strides == wLoc &&
            wLocIn.x >= 0 && wLocIn.x < ${u[2]} &&
            wLocIn.y >= 0 && wLocIn.y < ${u[3]}
          ) {
            float xVal = getX(batch, input_channel, wLocIn.y, wLocIn.x);
            float wVal = getW(input_channel, wOutChannel, wHOff, wWOff);
            value += xVal * wVal;
          }
        }
      }
    }
    ${c}
    ${i.output} = vec4(value, .0, .0, .0);
  }
`;return{...n,output:{dims:r,type:t[0].type,textureType:0},shaderSource:h,hasMain:!0}},Iu=(e,t,n)=>{let s=$u(t.length>2,n.cacheKey);return{...s,get:()=>Tu(e,t,s,n)}},Su=(e,t,n)=>e.run(Iu(e,t,n),t),Ou=(e,t)=>{let n=e.kernelShape.slice();if(e.kernelShape.length===0)for(let p=2;p<t[1].dims.length;++p)n.push(t[1].dims[p]);let s=e.pads.slice(),l=e.outputShape.slice(),u=t[0].dims;wu(u,n,e.dilations,e.autoPad,s,e.strides,e.outputPadding,l);let d=Object.assign({},e);return Object.assign(d,{kernelShape:n,pads:s,outputShape:l,cacheKey:e.cacheKey}),d},am=e=>{let t=e.attributes,n=ei(t),s=t.getString("auto_pad","NOTSET"),l=t.getInts("dilations",[1,1]),u=t.getInt("group",1),d=t.getInts("kernel_shape",[]),p=t.getInts("output_padding",[0,0]),o=t.getInts("output_shape",[]),r=t.getInts("pads",[0,0,0,0]),i=t.getInts("strides",[1,1]);return ve({autoPad:s,dilations:l,group:u,kernelShape:d,outputPadding:p,outputShape:o,pads:r,strides:i,...n})},Eu=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4||e[1].dims.length!==4)throw new Error("currently only support 2-dimensional conv");let n=e[0].dims[1],s=e[1].dims[0];if(n!==s)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let l=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==l))throw new Error("invalid bias");let u=e[0].dims.length-2;if(t.dilations.length!==u)throw new Error(`dilations should be ${u}D`);if(t.strides.length!==u)throw new Error(`strides should be ${u}D`);if(t.pads.length!==u*2)throw new Error(`pads should be ${u*2}D`);if(t.outputPadding.length!==u)throw new Error(`output_padding should be ${u}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape");if(e[0].type!=="float32"||e[1].type!=="float32")throw new Error("ConvTranspose input(X,W) should be float tensor");if(e.length===3&&e[2].type!=="float32")throw new Error("ConvTranspose input(bias) should be float tensor")}}),bi,dn,sm,Pu,yi,Au,ku,Du,Xa=I(()=>{"use strict";ze(),fe(),le(),bi={name:"Transpose",inputNames:["A"],inputTypes:[0]},dn=(e,t,n)=>(Du(t),[e.run({...bi,cacheHint:n.cacheKey,get:()=>Pu(e,t[0],n.perm)},t)]),sm=e=>ve({perm:e.attributes.getInts("perm",[])}),Pu=(e,t,n)=>{let s=t.dims;n=yi(s,n);let l=Au(s,n),u=s.length,d=`
      ${ku("perm",n,u)}
      float process(int indices[${u}]) {
        int a[${u}];
        perm(a, indices);
        return _A(a);
      }`;return{...bi,output:{dims:l,type:t.type,textureType:0},shaderSource:d}},yi=(e,t)=>(t&&t.length!==e.length&&(t=[...e.keys()].reverse()),t),Au=(e,t)=>(t=yi(e,t),ee.sortBasedOnPerm(e,t)),ku=(e,t,n)=>{let s=[];s.push(`void ${e}(out int a[${n}], int src[${n}]) {`);for(let l=0;l<n;++l)s.push(`	a[${t[l]}]=src[${l}];`);return s.push("	}"),s.join(`
`)},Du=e=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("input should be float tensor")}}),um,lm,zu,I1=I(()=>{"use strict";Xa(),um=(e,t,n)=>{zu(t);let s=n.blocksize,l=s*s,u=n.mode==="DCR"?[0,3,4,1,5,2]:[0,1,4,2,5,3],d=n.mode==="DCR"?[t[0].dims[0],s,s,t[0].dims[1]/l,t[0].dims[2],t[0].dims[3]]:[t[0].dims[0],t[0].dims[1]/l,s,s,t[0].dims[2],t[0].dims[3]],p=e.reshapeUnpacked(t[0],d),o={perm:u,cacheKey:`${u}`},[r]=dn(e,[p],o),i=[t[0].dims[0],t[0].dims[1]/l,t[0].dims[2]*s,t[0].dims[3]*s];return[e.reshapeUnpacked(r,i)]},lm=e=>{let t=e.attributes.getInt("blocksize");if(t<1)throw new Error(`blocksize must be >= 1, but got : ${t} for DepthToSpace`);let n=e.attributes.getString("mode","DCR");if(n!=="DCR"&&n!=="CRD")throw new Error(`unrecognized mode: ${n} for DepthToSpace`);return{mode:n,blocksize:t}},zu=e=>{if(e.length!==1)throw new Error(`DepthToSpace expect 1 inputs, but got ${e.length}`);if(e[0].type==="string"||e[0].dims.length!==4)throw new TypeError("DepthToSpace input should be a 4-D numeric tensor")}}),dm,pm,Nu,S1=I(()=>{"use strict";fe(),dm=(e,t,n)=>{Nu(t,n);let s=ee.flattenShape(t[0].dims,n);return[e.reshapeUnpacked(t[0],s)]},pm=e=>e.attributes.getInt("axis",1),Nu=(e,t)=>{if(!e||e.length!==1)throw new Error("Flatten requires 1 input.");let n=e[0].dims.length;if(n===0)throw new Error("scalar tensor is not supported.");if(t<-n||t>n)throw new Error("Invalid axis");if(e[0].type==="string")throw new Error("string tensor is not supported.")}}),mn,ti=I(()=>{"use strict";mn=["float32","float64","int32","int16","int8","uint16","uint32","uint8"]}),cm,hm,Cu,Ru,Bu,ju,O1=I(()=>{"use strict";ze(),ti(),fe(),le(),cm=(e,t,n)=>(ju(t,n.axis),[e.run(Bu(e,t,n),t)]),hm=e=>ve({axis:e.attributes.getInt("axis",0)}),Cu={name:"Gather",inputNames:["A","B"],inputTypes:[0,0]},Ru=(e,t,n,s)=>{let l=n[0].dims.slice(),u=n[1].dims.slice(),d=new Array(l.length+u.length-1);s=ee.normalizeAxis(s,l.length);let p=[];for(let c=0;c<d.length;c++)c<s?(d[c]=l[c],p.push(`inputIdx[${c}] = outputIdx[${c}];`)):c<s+u.length?(d[c]=u[c-s],p.push(`indexDataIdx[${c-s}] = outputIdx[${c}];`)):(d[c]=l[c-u.length+1],p.push(`inputIdx[${c-u.length+1}] = outputIdx[${c}];`));let o=d.length||1,r=l.length,i=u.length||1,a=`
      float process(int outputIdx[${o}]) {
        int inputIdx[${r}];
        int indexDataIdx[${i}];
        indexDataIdx[0] = 0;
        ${p.join(`
        `)}
        int idx = int(_B(indexDataIdx));
        inputIdx[${s}] = idx < 0 ? idx + ${l[s]} : idx;
        return _A(inputIdx);
      }`;return{...t,output:{dims:d,type:n[0].type,textureType:0},shaderSource:a}},Bu=(e,t,n)=>{let s={...Cu,cacheHint:n.cacheKey};return{...s,get:()=>Ru(e,s,t,n.axis)}},ju=(e,t)=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.");let n=e[0].dims.length;if(n<1)throw new Error("Invalid input shape.");if(t<-n||t>n-1)throw new Error("Invalid axis.");if(mn.indexOf(e[0].type)===-1)throw new Error("Invaid input type.");if(e[1].type!=="int32"&&e[1].type!=="int16")throw new Error("Invaid input type.")}}),ha,_i,fm,gm,Mu,Fu,Lu,E1=I(()=>{"use strict";ze(),fe(),le(),ha=(e,t,n)=>(Lu(t,n),[e.run(Mu(t,n),t)]),_i=(e,t)=>{let n=e.attributes.getInt("transA",0)!==0,s=e.attributes.getInt("transB",0)!==0,l=e.attributes.getFloat("alpha",1),u=e.attributes.getFloat("beta",1);return ve({transA:n,transB:s,alpha:l,beta:u,isOptionalC:t})},fm=e=>_i(e,!1),gm=e=>_i(e,!0),Mu=(e,t)=>{let n={name:"Gemm",inputNames:e.length===3?["A","B","C"]:["A","B"],inputTypes:e.length===3?[0,0,0]:[0,0],key:t.cacheKey};return{...n,get:()=>Fu(n,e,t)}},Fu=(e,t,n)=>{let s=t[0].dims.slice(),l=t[1].dims.slice(),[u,d]=Lf.getShapeOfGemmResult(s,n.transA,l,n.transB,t.length===3?t[2].dims:void 0),p=[u,d];if(!p)throw new Error("Can't use gemm on the given tensors");let o=s[s.length-1],r="";n.transA&&(o=s[0]),n.transA&&n.transB?r="value += _A_T(a) * _B_T(b);":n.transA&&!n.transB?r="value += _A_T(a) * _B(b);":!n.transA&&n.transB?r="value += _A(a) * _B_T(b);":!n.transA&&!n.transB&&(r="value += _A(a) * _B(b);");let i=p.length,a=t.length===3?`int c[${t[2].dims.length}];`:"",c=t.length===3?"bcastIndices_C(indices, c);":"",h=t.length===3?"value += beta * _C(c);":"",f=`
      float process(int indices[${i}]) {
          int a[${i}];
          int b[${i}];
          ${a}

          copyVec(indices, a);
          copyVec(indices, b);
          ${c}

          float value = 0.0;
          for (int k=0; k<${o}; ++k) {
              a[${i-1}] = k;
              b[${i-2}] = k;
              ${r}
          }

          value = value * alpha;
          ${h}
          return value;
      }`;return{...e,output:{dims:p,type:t[0].type,textureType:0},variables:[{name:"alpha",type:"float",data:n.alpha},{name:"beta",type:"float",data:n.beta}],shaderSource:f}},Lu=(e,t)=>{if(!e)throw new Error("Input is missing");if(t.isOptionalC&&(e.length<2||e.length>3))throw new Error("Invaid input shape.");if(!t.isOptionalC&&e.length!==3)throw new Error("Gemm requires 3 inputs");if(e.length===3&&e[2].dims.length!==1&&e[2].dims.length!==2)throw new Error("Invalid input shape of C");if(e[0].type!=="float32"&&e[0].type!=="float64"||e[1].type!=="float32"&&e[1].type!=="float64"||e.length===3&&e[2].type!=="float32"&&e[2].type!=="float64")throw new Error("Invalid input type.");if(e[0].type!==e[1].type||e.length===3&&e[0].type!==e[2].type)throw new Error("Input types are mismatched")}}),mm,bm,Vu,Uu,qu,Gu,Hu,P1=I(()=>{"use strict";ze(),le(),mm=(e,t,n)=>(Hu(t),[e.run(qu(e,t,n),t)]),bm=e=>{let t=e.attributes.getFloat("scale"),n=e.attributes.getFloats("bias");return ve({scale:t,bias:n})},Vu={name:"ImageScaler",inputNames:["X"],inputTypes:[0]},Uu=(e,t,n,s)=>{let l=n[0].dims.slice(),u=l.length,d=`
      ${Gu(s.bias.length)}
      float process(int indices[${u}]) {
        return _X(indices) * scale + getBias(bias, indices[1]);
      }`;return{...t,output:{dims:l,type:n[0].type,textureType:0},variables:[{name:"bias",type:"float",arrayLength:s.bias.length,data:s.bias},{name:"scale",type:"float",data:s.scale}],shaderSource:d}},qu=(e,t,n)=>{let s={...Vu,cacheHint:n.cacheKey};return{...s,get:()=>Uu(e,s,t,n)}},Gu=e=>{let t=[`float getBias(float bias[${e}], int channel) {`];for(let n=0;n<e;++n)n===0?t.push(`	if (channel == ${n}) { return bias[${n}]; }`):n===e-1?t.push(`	else { return bias[${n}]; }`):t.push(`	else if (channel == ${n}) { return bias[${n}]; }`);return t.push("	}"),t.join(`
`)},Hu=e=>{if(!e||e.length!==1)throw new Error("ImageScaler requires 1 input.");if(e[0].dims.length!==4)throw new Error("Invalid input shape.");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type.")}}),ym,_m,vi,Wu,Ku,Xu,Zu,Ju,Qu,A1=I(()=>{"use strict";$e(),le(),ym=(e,t,n)=>{Qu(t);let s=e.run(Ku(t[0]),t);return[e.run(Ju(e,t[0],n,s.dims),[t[0],s,t[1],t[2]])]},_m=e=>e.attributes.getFloat("epsilon",1e-5),vi={name:"InstanceNormalization_MeanAndVariance",inputNames:["X"],inputTypes:[0]},Wu=(e,t)=>{let n=t.dims.slice(),s=n[1],l=n[2]*n[3],u=[n[0],s],d=`
      vec4 process(int[2] indices) {
        vec4 v = vec4(0.0);
        int a[4];
        a[0] = indices[0];
        a[1] = indices[1];
        float temp = 0.0;
        for(int a2=0; a2<${n[2]}; a2++) {
          a[2] = a2;
          for(int a3=0; a3<${n[3]}; a3++) {
            a[3] = a3;
            float x = _X(a);
            temp += x;
          }
        }
        float mean = temp / float(${l});
        temp = 0.0;
        for(int a2=0; a2<${n[2]}; a2++) {
          a[2] = a2;
          for(int a3=0; a3<${n[3]}; a3++) {
            a[3] = a3;
            float x = _X(a);
            temp += (x - mean) * (x - mean);
          }
        }
        v.r = mean;
        v.g = temp / float(${l});

        return v;
      }`;return{...e,output:{dims:u,type:t.type,textureType:4},shaderSource:d}},Ku=e=>({...vi,get:()=>Wu(vi,e)}),Xu={name:"InstanceNormalization_ComputeOutput",inputNames:["X","MeanAndVariance","Scale","B"],inputTypes:[0,4,0,0]},Zu=(e,t,n,s,l)=>{let u=se(e.session.backend.glContext.version),[d,p]=e.calculateTextureWidthAndHeight(l,4),[o,r]=[d/4,p],i=`
      vec4 get_MeanAndVariance(int[2] mv) {
        int offset = indicesToOffset_MeanAndVariance(mv);
        vec2 coords = offsetToCoords(offset, ${o}, ${r});
        return ${u.texture2D}(MeanAndVariance, coords);
      }

      float process(int[4] indices) {
        int mv[2];
        mv[0] = indices[0];
        mv[1] = indices[1];
        vec4 mean_and_variance = get_MeanAndVariance(mv);
        float mean = mean_and_variance.r;
        float variance = mean_and_variance.g;

        int sb[1];
        sb[0] = indices[1];
        float scale = _Scale(sb);
        float b = _B(sb);

        return scale * (_X(indices) - mean) / sqrt(variance + epsilon) + b;
      }`;return{...t,output:{dims:n.dims,type:n.type,textureType:0},variables:[{name:"epsilon",type:"float",data:s}],shaderSource:i}},Ju=(e,t,n,s)=>{let l={...Xu,cacheHint:`${n}`};return{...l,get:()=>Zu(e,l,t,n,s)}},Qu=e=>{if(!e||e.length!==3)throw new Error("InstanceNormalization requires 3 inputs.");let t=e[0],n=e[1],s=e[2];if(t.dims.length<3||n.dims.length!==1||s.dims.length!==1)throw new Error("Invalid input shape.");if(n.dims[0]!==t.dims[1]||s.dims[0]!==t.dims[1])throw new Error("Input shapes are mismatched.");if(t.type!=="float32"&&t.type!=="float64"||n.type!=="float32"&&n.type!=="float64"||s.type!=="float32"&&s.type!=="float64")throw new Error("Invalid input type.");if(e[0].dims.length!==4)throw new Error("Only support 4-D input shape.")}});function k1(e,t){let n=e[0].dims[1],s=e[0].dims.length,l=-Math.floor((t.size-1)/2),u=Math.ceil((t.size-1)/2),d=`float(${t.alpha}) / float(${t.size})`,p=`float(${t.bias})`,o=`float(${t.beta})`,r=`
    float process(int indices[${s}]) {
        int c = indices[1];
        float x = _X(indices);
        float square_sum = 0.0;

        for (int i = ${l}; i <= ${u}; i++) {
          int idx = c + i;
          if (c >= 0 && c < ${n}) {
            indices[1] = idx;
            float j = _X(indices);
            square_sum += j * j;
          }
        }
        return x / pow(${p} + ${d} * square_sum, ${o});
    }`;return{...Za,cacheHint:t.cacheKey,output:{dims:e[0].dims,type:e[0].type,textureType:0},shaderSource:r}}function D1(e,t){return{...Za,cacheHint:t.cacheKey,get:()=>k1(e,t)}}var vm,wm,Za,Yu,z1=I(()=>{"use strict";ze(),le(),vm=(e,t,n)=>(Yu(t),[e.run(D1(t,n),t)]),wm=e=>{let t=e.attributes.getFloat("alpha",1e-4),n=e.attributes.getFloat("beta",.75),s=e.attributes.getFloat("bias",1),l=e.attributes.getInt("size");return ve({alpha:t,beta:n,bias:s,size:l})},Za={name:"LRN",inputNames:["X"],inputTypes:[0]},Yu=e=>{if(!e||e.length!==1)throw new Error("LRN requires 1 input.");if(e[0].dims.length!==4)throw new Error('currently only support LRN for input with "NCHW" format');if(e[0].type!=="float32")throw new Error("input should be float type")}}),el,fa,xm,$m,Tm,tl,rl,nl,il,ol,al,sl,ul,N1=I(()=>{"use strict";ze(),fe(),$e(),le(),el={name:"Pad",inputNames:["A"],inputTypes:[0]},fa=(e,t,n)=>(nl(t),[e.run({...el,cacheHint:n.cacheKey,get:()=>rl(e,t[0],n)},t)]),xm=e=>{let t=e.attributes.getString("mode","constant"),n=e.attributes.getFloat("value",0),s=e.attributes.getInts("pads");return ve({mode:t,value:n,pads:s})},$m=(e,t,n)=>{il(t);let s=tl(e,t,n);return fa(e,[t[0]],s)},Tm=e=>e.attributes.getString("mode","constant"),tl=(e,t,n)=>{if(!e.session.isInitializer(t[1].dataId)||t.length>=3&&!e.session.isInitializer(t[2].dataId))throw new Error("dynamic pad attributes are not allowed");let s=Array.from(t[1].integerData),l=t.length>=3?t[2].floatData[0]:0;return ve({mode:n,pads:s,value:l})},rl=(e,t,n)=>{let s=ee.padShape(t.dims.slice(),n.pads),l=s.length,u=`
      ${ol(e,t,n)}
      float process(int[${l}] indices) {
          return padA(indices);
      }`;return{name:"Pad",inputNames:["A"],inputTypes:[0],output:{dims:s,type:t.type,textureType:0},shaderSource:u}},nl=e=>{if(!e||e.length!==1)throw new Error("Pad requires 1 input");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type.")},il=e=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Pad requires 2 or 3 inputs");if(e[1].type!=="int32")throw new Error("Invalid input type.");if(e.length>=3&&e[2].type==="string")throw new Error("Invalid input type.")},ol=(e,t,n)=>{let s=se(e.session.backend.glContext.version),[l,u]=e.calculateTextureWidthAndHeight(t.dims,0),d=ee.computeStrides(t.dims);switch(n.mode){case"constant":return al(s,t.dims,d,l,u,n.pads,n.value);case"reflect":return sl(s,t.dims,d,l,u,n.pads);case"edge":return ul(s,t.dims,d,l,u,n.pads);default:throw new Error("Invalid mode")}},al=(e,t,n,s,l,u,d)=>{let p=t.length,o="";for(let r=p-1;r>=0;--r)o+=`
        k = m[${r}] - ${u[r]};
        if (k < 0)  return constant;
        if (k >= ${t[r]}) return constant;
        offset += k * ${n[r]};
        `;return`
      float padA(int m[${p}]) {
        const float constant = float(${d});
        int offset = 0;
        int k = 0;
        ${o}
        vec2 coords = offsetToCoords(offset, ${s}, ${l});
        float value = getColorAsFloat(${e.texture2D}(A, coords));
        return value;
      }
      `},sl=(e,t,n,s,l,u)=>{let d=t.length,p="";for(let o=d-1;o>=0;--o)p+=`
        k = m[${o}] - ${u[o]};
        if (k < 0) { k = -k; }
        {
          const int _2n_1 = ${2*(t[o]-1)};
          k = int( mod( float(k), float(_2n_1) ) ) ;
          if(k >= ${t[o]}) { k = _2n_1 - k; }
        }
        offset += k * ${n[o]};
        `;return`
      float padA(int m[${d}]) {
        int offset = 0;
        int k = 0;
        ${p}
        vec2 coords = offsetToCoords(offset, ${s}, ${l});
        float value = getColorAsFloat(${e.texture2D}(A, coords));
        return value;
      }
      `},ul=(e,t,n,s,l,u)=>{let d=t.length,p="";for(let o=d-1;o>=0;--o)p+=`
        k = m[${o}] - ${u[o]};
        if (k < 0)  k = 0;
        if (k >= ${t[o]}) k = ${t[o]-1};
        offset += k * ${n[o]};
      `;return`
      float padA(int m[${d}]) {
        int offset = 0;
        int k = 0;
        ${p}
        vec2 coords = offsetToCoords(offset, ${s}, ${l});
        float value = getColorAsFloat(${e.texture2D}(A, coords));
        return value;
      }
      `}}),Im,Sm,wi,Om,Em,Pm,Am,xi,$i,ll,Ti,km,Cr,Ii,Rr,dl,C1=I(()=>{"use strict";ze(),fe(),le(),Im=(e,t,n)=>{Cr(t);let s={name:"AveragePool",inputNames:["X"],inputTypes:[0],cacheHint:n.cacheKey};return[e.run({...s,get:()=>wi(t,s,!1,n)},t)]},Sm=e=>{let t=e.attributes.getString("auto_pad","NOTSET"),n=e.attributes.getInt("ceil_mode",0),s=e.attributes.getInt("count_include_pad",0)!==0,l=e.attributes.getInts("kernel_shape"),u=e.attributes.getInts("strides",[]),d=e.attributes.getInts("pads",[]);if(n!==0)throw new Error("using ceil() in shape computation is not yet supported for AveragePool");return ve({autoPad:t,ceilMode:n,countIncludePad:s,kernelShape:l,strides:u,pads:d})},wi=(e,t,n,s)=>{let[l,u]=$i(e,s,n),d=ee.size(l.kernelShape),p="value += _X(x);",o="";l.countIncludePad?o+=`value /= float(${d});`:o+=`value /= float(${d} - pad);`;let r=`
        ${Ii(e[0].dims,l,p,o,"0.0")}
      `;return{...t,output:{dims:u,type:e[0].type,textureType:0},shaderSource:r}},Om=(e,t,n)=>{Cr(t);let s={name:"GlobalAveragePool",inputNames:["X"],inputTypes:[0],cacheHint:`${n.countIncludePad}`};return[e.run({...s,get:()=>wi(t,s,!0,n)},t)]},Em=e=>{let t=e.attributes.getInt("count_include_pad",0)!==0;return ve({autoPad:"",ceilMode:0,countIncludePad:t,kernelShape:[],strides:[],pads:[]})},Pm=(e,t,n)=>{Cr(t);let s={name:"MaxPool",inputNames:["X"],inputTypes:[0],cacheHint:n.cacheKey};return[e.run({...s,get:()=>xi(t,s,!1,n)},t)]},Am=e=>{let t=e.attributes.getString("auto_pad","NOTSET"),n=e.attributes.getInt("ceil_mode",0),s=e.attributes.getInts("kernel_shape"),l=e.attributes.getInts("strides",[]),u=e.attributes.getInts("pads",[]),d=e.attributes.getInt("storage_order",0),p=e.attributes.getInts("dilations",[]);if(d!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(n!==0)throw new Error("using ceil() in shape computation is not yet supported for MaxPool");return ve({autoPad:t,ceilMode:n,countIncludePad:!1,kernelShape:s,strides:l,pads:u,storageOrder:d,dilations:p})},xi=(e,t,n,s)=>{let[l,u]=$i(e,s,n),d=`
      ${Ii(e[0].dims,l,`
      value = max(_X(x), value);
    `,"","-1e5")}
    `;return{...t,output:{dims:u,type:e[0].type,textureType:0},shaderSource:d}},$i=(e,t,n)=>{let s=e[0].dims.slice(),l=Object.hasOwnProperty.call(t,"dilations"),u=t.kernelShape.slice(),d=t.strides.slice(),p=l?t.dilations.slice():[],o=t.pads.slice();Mn.adjustPoolAttributes(n,s,u,d,p,o);let r=Mn.computePoolOutputShape(n,s,d,p,u,o,t.autoPad),i=Object.assign({},t);return l?Object.assign(i,{kernelShape:u,strides:d,pads:o,dilations:p,cacheKey:t.cacheKey}):Object.assign(i,{kernelShape:u,strides:d,pads:o,cacheKey:t.cacheKey}),[i,r]},ll={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[],cacheKey:""},Ti={name:"GlobalMaxPool",inputNames:["X"],inputTypes:[0]},km=(e,t)=>(Cr(t),[e.run({...Ti,get:()=>xi(t,Ti,!0,ll)},t)]),Cr=e=>{if(!e||e.length!==1)throw new Error("Pool ops requires 1 input.");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type.")},Ii=(e,t,n,s,l)=>{let u=e.length;if(t.kernelShape.length<=2){let d=t.kernelShape[t.kernelShape.length-1],p=t.strides[t.strides.length-1],o=t.pads[t.pads.length/2-1],r=t.pads[t.pads.length-1],i=e[u-1],a="",c="",h="";if(o+r!==0?a=`
          for (int i = 0; i < ${d}; i++) {
            x[${u} - 1] = indices[${u} - 1] * ${p} - ${o} + i;
            if (x[${u} - 1] < 0 || x[${u} - 1] >= ${i}) {
              pad++;
              continue;
            }
            ${n}
          }`:a=`
          for (int i = 0; i < ${d}; i++) {
            x[${u} - 1] = indices[${u} - 1] * ${p} - ${o} + i;
            ${n}
          }`,t.kernelShape.length===2){let f=t.kernelShape[t.kernelShape.length-2],g=t.strides[t.strides.length-2],b=t.pads[t.pads.length/2-2],y=t.pads[t.pads.length-2],m=e[u-2];b+y!==0?c=`
            for (int j = 0; j < ${f}; j++) {
              x[${u} - 2] = indices[${u} - 2] * ${g} - ${b} + j;
              if (x[${u} - 2] < 0 || x[${u} - 2] >= ${m}) {
                pad+= ${d};
                continue;
              }
          `:c=`
            for (int j = 0; j < ${f}; j++) {
              x[${u} - 2] = indices[${u} - 2] * ${g} - ${b} + j;
            `,h=`
          }
        `}return`
        float process(int indices[${u}]) {
          int x[${u}];
          copyVec(indices, x);

          float value = ${l};
          int pad = 0;
          ${c}
          ${a}
          ${h}
          ${s}
          return value;
        }
      `}else{let d=ee.size(t.kernelShape),p=ee.computeStrides(t.kernelShape),o=p.length,r=t.pads.length,i=dl(o),a=Rr(e,"inputDims"),c=Rr(t.pads,"pads"),h=Rr(p,"kernelStrides"),f=Rr(t.strides,"strides"),g=t.pads.reduce((y,m)=>y+m),b="";return g?b=`
            if (x[j] >= inputDims[j] || x[j] < 0) {
              pad++;
              isPad = true;
              break;
            }
          }
          if (!isPad) {
            ${n}
          }`:b=`
          }
          ${n}
        `,`
        ${i}
        float process(int indices[${u}]) {
          int x[${u}];
          copyVec(indices, x);
          int offset[${o}];
          int pads[${r}];
          int inputDims[${u}];
          int kernelStrides[${o}];
          int strides[${o}];
          ${c}
          ${a}
          ${f}
          ${h}

          float value = ${l};
          int pad = 0;
          bool isPad = false;
          for (int i = 0; i < ${d}; i++) {
            offsetToIndices(i, kernelStrides, offset);
            isPad = false;
            for (int j = ${u} - ${o}; j < ${u}; j++) {
              x[j] = indices[j] * strides[j - ${u} + ${o}]
                + offset[j - ${u} + ${o}] - pads[j - 2];
              ${b}
          }
          ${s}

          return value;
        }
      `}},Rr=(e,t)=>{let n="";for(let s=0;s<e.length;s++)n+=`
      ${t}[${s}] = ${e[s]};
    `;return n},dl=e=>`
  void offsetToIndices(int offset, int[${e}] strides, out int[${e}] indices) {
    if (${e} == 0) {
      return;
    }
    for (int i = 0; i < ${e} - 1; ++i) {
      indices[i] = offset / strides[i];
      offset -= indices[i] * strides[i];
    }
    indices[${e} - 1] = offset;
  }`}),wt,At,pl,cl,Dm,zm,Nm,Cm,Rm,Bm,jm,R1=I(()=>{"use strict";ze(),ti(),fe(),le(),wt=(e,t,n,s,l)=>{cl(t);let u={name:s,inputNames:["A"],inputTypes:[0]};return[e.run({...u,cacheHint:n.cacheKey,get:()=>pl(e,t,n,s,l,u)},t)]},At=e=>{let t=e.attributes.getInts("axes",[]),n=e.attributes.getInt("keepdims",1)===1;return ve({axes:t,keepDims:n})},pl=(e,t,n,s,l,u)=>{let d=[],p=t[0].dims.length||1,o=[],r=ee.normalizeAxes(n.axes,t[0].dims.length),i=l(t,r),a=i[1];for(let h=0;h<t[0].dims.length;h++)r.indexOf(h)>=0||r.length===0?(n.keepDims&&d.push(1),a=`
          for(int j${h} = 0; j${h} < ${t[0].dims[h]}; j${h}++) {
            inputIdx[${h}] = j${h};
            ${a}
          }`):(o.push(`inputIdx[${h}] = outputIdx[${d.length}];`),d.push(t[0].dims[h]));let c=`
      float process(int outputIdx[${d.length||1}]) {
        float value;                 // final result
        int inputIdx[${p}];      // addressing input data
        ${o.join(`
`)}
        ${i[0]}       // init ops for reduce max/min
        ${a}
        ${i[2]}       // final computation for reduce mean
        return value;
      }`;return{...u,output:{dims:d,type:t[0].type,textureType:0},shaderSource:c}},cl=e=>{if(!e||e.length!==1)throw new Error("Reduce op requires 1 input.");if(mn.indexOf(e[0].type)===-1)throw new Error("Invalid input type.")},Dm=(e,t,n)=>wt(e,t,n,"ReduceSum",()=>["value = 0.0;","value += _A(inputIdx);",""]),zm=(e,t,n)=>wt(e,t,n,"ReduceMean",(s,l)=>{let u=1;for(let d=0;d<s[0].dims.length;d++)(l.indexOf(d)>=0||l.length===0)&&(u*=s[0].dims[d]);return["value = 0.0;","value += _A(inputIdx);",`value /= ${u}.;`]}),Nm=(e,t,n)=>wt(e,t,n,"ReduceMax",(s,l)=>{let u=[];for(let d=0;d<s[0].dims.length;d++)(l.indexOf(d)>=0||l.length===0)&&u.push(`inputIdx[${d}] = 0;`);return[`${u.join(`
`)}
value = _A(inputIdx);`,"value = max(value, _A(inputIdx));",""]}),Cm=(e,t,n)=>wt(e,t,n,"ReduceMin",(s,l)=>{let u=[];for(let d=0;d<s[0].dims.length;d++)(l.indexOf(d)>=0||l.length===0)&&u.push(`inputIdx[${d}] = 0;`);return[`${u.join(`
`)}
value = _A(inputIdx);`,"value = min(value, _A(inputIdx));",""]}),Rm=(e,t,n)=>wt(e,t,n,"ReduceProd",()=>["value = 1.0;","value *= _A(inputIdx);",""]),Bm=(e,t,n)=>wt(e,t,n,"ReduceLogSum",()=>["value = 0.0;","value += _A(inputIdx);","value = log(value);"]),jm=(e,t,n)=>wt(e,t,n,"ReduceLogSumSquare",()=>["float t; value = 0.0;","t = _A(inputIdx); value += t * t;",""])}),Mm,B1=I(()=>{"use strict";fe(),Mm=(e,t)=>{let n=ee.calculateReshapedDims(t[0].dims,t[1].integerData);return e.session.pack?[e.reshapePacked(t[0],n)]:[e.reshapeUnpacked(t[0],n)]}}),Si,ga,Fm,Lm,on,hl,ma,Ln,Vm=I(()=>{"use strict";ze(),$e(),le(),Si={name:"Upsample",inputNames:["X"],inputTypes:[0]},ga=(e,t,n)=>(ma(t,n),[e.run({...Si,cacheHint:n.cacheKey,get:()=>hl(e,t,n)},t)]),Fm=e=>on(e,7),Lm=e=>on(e,9),on=(e,t)=>{let n=t>=10,s=e.attributes.getString("mode","nearest");if(s!=="nearest"&&s!=="linear"&&(t<11||s!=="cubic"))throw new Error(`unrecognized mode: ${s}`);let l=[];t<9&&(l=e.attributes.getFloats("scales"),Ln(l,s,n));let u=e.attributes.getFloat("extrapolation_value",0),d=t>10?e.attributes.getString("coordinate_transformation_mode","half_pixel"):"asymmetric";if(["asymmetric","pytorch_half_pixel","tf_half_pixel_for_nn","align_corners","tf_crop_and_resize","half_pixel"].indexOf(d)===-1)throw new Error(`coordinate_transform_mode '${d}' is not supported`);let p=d==="tf_crop_and_resize",o=p,r=s==="nearest"&&t>=11?e.attributes.getString("nearest_mode","round_prefer_floor"):"";if(["round_prefer_floor","round_prefer_ceil","floor","ceil",""].indexOf(r)===-1)throw new Error(`nearest_mode '${r}' is not supported`);let i=e.attributes.getFloat("cubic_coeff_a",-.75),a=e.attributes.getInt("exclude_outside",0)!==0;if(a&&s!=="cubic")throw new Error("exclude_outside can be set to 1 only when mode is CUBIC.");let c=t<11?!0:s==="nearest"&&d==="asymmetric"&&r==="floor",h=0,f=0,g=0;return t>10?e.inputs.length>2?(h=1,f=2,g=3):(f=1,g=2):t===9&&(f=1),ve({opset:t,isResize:n,mode:s,scales:l,extrapolationValue:u,coordinateTransformMode:d,useExtrapolation:o,needRoiInput:p,nearestMode:r,cubicCoefficientA:i,excludeOutside:a,useNearest2xOptimization:c,roiInputIdx:h,scalesInputIdx:f,sizesInputIdx:g})},hl=(e,t,n)=>{let s=se(e.session.backend.glContext.version),[l,u]=e.calculateTextureWidthAndHeight(t[0].dims,0),d=t[0].dims.map((g,b)=>Math.floor(g*n.scales[b])),[p,o]=e.calculateTextureWidthAndHeight(d,0),r=d.length,i=new Array(r),a=new Array(r),c=`
      int output_pitches[${r}];
      int input_pitches[${r}];
      `;for(let g=r-1;g>=0;g--)i[g]=g===r-1?1:i[g+1]*d[g+1],a[g]=g===r-1?1:a[g+1]*t[0].dims[g+1],c+=`
        output_pitches[${g}] = ${i[g]};
        input_pitches[${g}] = ${a[g]};
        `;let h=`
      float getInputFloat(int index) {
        vec2 coords = offsetToCoords(index, ${l}, ${u});
        float value = getColorAsFloat(${s.texture2D}(X, coords));
        return value;
      }
      `,f=n.mode==="nearest"?`
    ${h}
    float process(int indices[${r}]) {
      int input_index = 0;
      int output_index = coordsToOffset(TexCoords, ${p}, ${o});

      ${c}

      int d, m;
      for (int dim = 0; dim < ${r}; ++dim) {
        d = output_index / output_pitches[dim];
        m = output_index - d * output_pitches[dim];
        output_index = m;

        if (scales[dim] != 1 && d > 0) {
          int d2 = d / scales[dim];
          m = d - d2 * scales[dim];
          d = d2;
        }
        input_index += input_pitches[dim] * d;
      }

      return getInputFloat(input_index);
    }`:r===4?`
    ${h}
    float process(int indices[4]) {
      int input_index = 0;
      int output_index = coordsToOffset(TexCoords, ${p}, ${o});

      ${c}

      int m;
      int index_of_dim0, index_of_dim1, index_of_dim2, index_of_dim3;
      index_of_dim0 = output_index / output_pitches[0];
      m = output_index - index_of_dim0 * output_pitches[0];
      index_of_dim1 = m / output_pitches[1];
      m = m - index_of_dim1 * output_pitches[1];
      index_of_dim2 = m / output_pitches[2];
      m = m - index_of_dim2 * output_pitches[2];
      index_of_dim3 = m;

      int index_of_input_dim2, index_of_input_dim3, x_offset, y_offset;
      index_of_input_dim2 = index_of_dim2 / scales[2];
      y_offset = index_of_dim2 - index_of_input_dim2 * scales[2];
      index_of_input_dim3 = index_of_dim3 / scales[3];
      x_offset = index_of_dim3 - index_of_input_dim3 * scales[3];

      input_index = index_of_dim0 * input_pitches[0] +
            index_of_dim1 * input_pitches[1] +
            index_of_input_dim2 * input_pitches[2] +
            index_of_input_dim3;

      float x00 = getInputFloat(input_index);
      float x10, x01, x11;

      bool end_of_dim2 = false;
      if (index_of_input_dim2 == (${t[0].dims[2]} - 1)) {
        // It's the end in dimension 2
        x01 = x00;
        end_of_dim2 = true;
      } else {
        x01 = getInputFloat(input_index + input_pitches[2]);
      }

      if (index_of_input_dim3 == (input_pitches[2] - 1)) {
        // It's the end in dimension 3
        x10 = x00;
        x11 = x01;
      }
      else {
        x10 = getInputFloat(input_index + 1);
        x11 = end_of_dim2 ? x10 : getInputFloat(input_index + input_pitches[2] + 1);
      }

      float y0 = x00 + float(y_offset) * (x01 - x00) / float(scales[2]);
      float y1 = x10 + float(y_offset) * (x11 - x10) / float(scales[2]);
      return y0 + float(x_offset) * (y1 - y0) / float(scales[3]);
    }`:`
    ${h}
    float process(int indices[2]) {
      int input_index = 0;
      int output_index = coordsToOffset(TexCoords, ${p}, ${o});

      ${c}

      int m;
      int index_of_dim0, index_of_dim1;
      index_of_dim0 = output_index / output_pitches[0];
      m = output_index - index_of_dim0 * output_pitches[0];
      index_of_dim1 = m;

      int index_of_input_dim0, index_of_input_dim1, x_offset, y_offset;
      index_of_input_dim0 = index_of_dim0 / scales[0];
      y_offset = index_of_dim0 - index_of_input_dim0 * scales[0];
      index_of_input_dim1 = index_of_dim1 / scales[1];
      x_offset = index_of_dim1 - index_of_input_dim1 * scales[1];

      input_index = index_of_input_dim0 * input_pitches[0] + index_of_input_dim1;

      float x00 = getInputFloat(input_index);
      float x10, x01, x11;

      bool end_of_dim0 = false;
      if (index_of_input_dim0 == (${t[0].dims[0]} - 1)) {
        // It's the end in dimension 0
        x01 = x00;
        end_of_dim0 = true;
      } else {
        x01 = getInputFloat(input_index + input_pitches[0]);
      }

      if (index_of_input_dim1 == (input_pitches[0] - 1)) {
        // It's the end in dimension 1
        x10 = x00;
        x11 = x01;
      }
      else {
        x10 = getInputFloat(input_index + 1);
        x11 = end_of_dim0 ? x10 : getInputFloat(input_index + input_pitches[0] + 1);
      }

      float y0 = x00 + float(y_offset) * (x01 - x00) / float(scales[0]);
      float y1 = x10 + float(y_offset) * (x11 - x10) / float(scales[0]);
      return y0 + float(x_offset) * (y1 - y0) / float(scales[1]);
    }`;return{...Si,output:{dims:d,type:t[0].type,textureType:0},shaderSource:f,variables:[{name:"scales",type:"int",arrayLength:n.scales.length,data:n.scales.map(g=>Math.ceil(g))}]}},ma=(e,t)=>{if(!e||t.opset<9&&e.length!==1||t.opset>=9&&t.opset<11&&e.length!==2||t.opset>=11&&e.length<2)throw new Error("invalid inputs.");if(t.scales.length>0&&e[0].dims.length!==t.scales.length)throw new Error("Invalid input shape.");if(e[0].type==="string")throw new Error("Invalid input tensor types.")},Ln=(e,t,n)=>{if(n){for(let s of e)if(s<=0)throw new Error("Scale value should be greater than 0.")}else for(let s of e)if(s<1)throw new Error("Scale value should be greater than or equal to 1.");if((t==="linear"||t==="cubic")&&e.length!==2&&(e.length!==4||e[0]!==1||e[1]!==1))throw new Error(`'Linear' mode and 'Cubic' mode only support 2-D inputs ('Bilinear', 'Bicubic')         or 4-D inputs with the corresponding outermost 2 scale values being 1         in the ${n?"Resize":"Upsample"} opeartor.`)}}),vn,ba,Um,qm,fl,gl,ml,bl,j1=I(()=>{"use strict";$e(),le(),yt(),Or(),Vm(),vn={name:"Resize",inputNames:["A"],inputTypes:[2]},ba=(e,t,n)=>(ma(t,n),[e.run({...vn,cacheHint:n.cacheKey,get:()=>fl(e,t,n)},t)]),Um=e=>on(e,10),qm=e=>on(e,11),fl=(e,t,n)=>{let s=se(e.session.backend.glContext.version),[l,u]=gl(t,n);if(l.every(m=>m===1)&&n.coordinateTransformMode!=="tf_crop_and_resize")return{...vn,output:{dims:u,type:t[0].type,textureType:2},hasMain:!0,shaderSource:`void main() {
                    vec4 v = ${s.texture2D}(X, TexCoords);
                    ${s.output} = v;
                }`};let d=u.length;if(d<2)throw new Error(`output dimension should be at least 2, but got ${d}`);let p=u[d-2],o=u[d-1],r=t[0].dims;if(d!==r.length)throw new Error(`output dimension should match input ${r.length}, but got ${d}`);let i=r[d-2],a=r[d-1],c=l[d-2],h=l[d-1],f="";if(n.mode!=="linear")throw new Error(`resize (packed) does not support mode: '${n.mode}'`);switch(n.coordinateTransformMode){case"asymmetric":f=`
                    vec4 getSourceFracIndex(ivec4 coords) {
                        return vec4(coords) / scaleWHWH;
                    }
                `;break;case"half_pixel":f=`
                    vec4 getSourceFracIndex(ivec4 coords) {
                        return (vec4(coords) + 0.5) / scaleWHWH - 0.5;
                    }
                `;break;case"pytorch_half_pixel":f=`
                    vec4 getSourceFracIndex(ivec4 coords) {
                        vec4 fcoords = vec4(coords);
                        return vec4(
                            ${o}.0 > 1.0 ? (fcoords.x + 0.5) / scaleWHWH.x - 0.5 : 0.0,
                            ${p}.0 > 1.0 ? (fcoords.y + 0.5) / scaleWHWH.y - 0.5 : 0.0,
                            ${o}.0 > 1.0 ? (fcoords.z + 0.5) / scaleWHWH.z - 0.5 : 0.0,
                            ${p}.0 > 1.0 ? (fcoords.w + 0.5) / scaleWHWH.w - 0.5 : 0.0
                          );
                    }
                `;break;case"align_corners":f=`
                    vec4 getSourceFracIndex(ivec4 coords) {
                        vec4 resized = vec4(${o}.0 - 1.0, ${p}.0 - 1.0, ${o}.0 - 1.0,
                            ${p}.0 - 1.0);
                        vec4 original = vec4(${a}.0 - 1.0, ${i}.0 - 1.0, ${a}.0 - 1.0,
                            ${i}.0 - 1.0);
                        vec4 new_scale = original / resized;
                        return vec4(coords) * new_scale;
                    }
                `;break;default:throw new Error(`resize (packed) does not support coordinateTransformMode:                                 '${n.coordinateTransformMode}'`)}let g=Ct(d),b=fn(),y=`
            const vec2 inputWH = vec2(${i}.0, ${a}.0);
            const vec4 scaleWHWH = vec4(float(${c}), float(${h}), float(${c}), float(${h}));
            ${b}
            ${f}
            float getAValue(int x10, int r, int c, int d) {
                return getChannel(getA(x10, r, c, d), vec2(c, d));
            }
            void main() {
                ${g} rc = getOutputCoords();

                int batch = rc[0];
                int depth = rc[1];

                // retrieve the 4 coordinates that is used in the 4 packed output values.
                ivec4 coords = ivec4(rc.wz, rc.w + 1, rc.z + 1);

                // calculate the source index in fraction
                vec4 sourceFrac = getSourceFracIndex(coords);

                // get the lower and upper bound of the 4 values that will be packed into one texel.
                ivec4 x00 = ivec4(max(sourceFrac.xy, vec2(0.0)), min(inputWH - 1.0, ceil(sourceFrac.xy)));
                ivec4 x01 = ivec4(max(sourceFrac.xw, vec2(0.0)), min(inputWH - 1.0, ceil(sourceFrac.xw)));
                ivec4 x10 = ivec4(max(sourceFrac.zy, vec2(0.0)), min(inputWH - 1.0, ceil(sourceFrac.zy)));
                ivec4 x11 = ivec4(max(sourceFrac.zw, vec2(0.0)), min(inputWH - 1.0, ceil(sourceFrac.zw)));

                bool hasNextRow = rc.w < ${p-1};
                bool hasNextCol = rc.z < ${o-1};

                // pack x00, x01, x10, x11's top-left corner into one vec4 structure
                vec4 topLeft = vec4(
                    getAValue(batch, depth, x00.x, x00.y),
                    hasNextCol ? getAValue(batch, depth, x01.x, x01.y) : 0.0,
                    hasNextRow ? getAValue(batch, depth, x10.x, x10.y) : 0.0,
                    (hasNextRow && hasNextCol) ? getAValue(batch, depth, x11.x, x11.y) : 0.0);

                // pack x00, x01, x10, x11's top-right corner into one vec4 structure
                vec4 topRight = vec4(
                    getAValue(batch, depth, x00.x, x00.w),
                    hasNextCol ? getAValue(batch, depth, x01.x, x01.w) : 0.0,
                    hasNextRow ? getAValue(batch, depth, x10.x, x10.w) : 0.0,
                    (hasNextRow && hasNextCol) ? getAValue(batch, depth, x11.x, x11.w) : 0.0);

                // pack x00, x01, x10, x11's bottom-left corner into one vec4 structure
                vec4 bottomLeft = vec4(
                    getAValue(batch, depth, x00.z, x00.y),
                    hasNextCol ? getAValue(batch, depth, x01.z, x01.y) : 0.0,
                    hasNextRow ? getAValue(batch, depth, x10.z, x10.y) : 0.0,
                    (hasNextRow && hasNextCol) ? getAValue(batch, depth, x11.z, x11.y) : 0.0);

                // pack x00, x01, x10, x11's bottom-right corner into one vec4 structure
                vec4 bottomRight = vec4(
                    getAValue(batch, depth, x00.z, x00.w),
                    hasNextCol ? getAValue(batch, depth, x01.z, x01.w) : 0.0,
                    hasNextRow ? getAValue(batch, depth, x10.z, x10.w) : 0.0,
                    (hasNextRow && hasNextCol) ? getAValue(batch, depth, x11.z, x11.w) : 0.0);

                // calculate the interpolation fraction on u and v direction
                vec4 frac = vec4(sourceFrac) - floor(sourceFrac);
                vec4 clampFrac = clamp(frac, vec4(0.0), vec4(1.0));

                vec4 top = mix(topLeft, topRight, clampFrac.ywyw);
                vec4 bottom = mix(bottomLeft, bottomRight, clampFrac.ywyw);
                vec4 newValue = mix(top, bottom, clampFrac.xxzz);

                ${s.output} = vec4(newValue);
            }
        `;return{...vn,output:{dims:u,type:t[0].type,textureType:2},hasMain:!0,shaderSource:y}},gl=(e,t)=>{let n=e[0].dims,s=t.scales,l;if(s.length===0){let d=e[t.scalesInputIdx];if(d&&d.size!==0){if(e[t.sizesInputIdx])throw new Error("Only one of scales or sizes must be provided as input.");s=ml(d,t.mode,t.isResize)}else{let p=e[t.sizesInputIdx];if(!p||p.size===0)throw new Error("Either scales or sizes MUST be provided as input.");l=Array.from(p.integerData),s=bl(l,n,t.mode,t.isResize)}}else if(e[t.sizesInputIdx])throw new Error("Only one of scales or sizes must be provided as input.");let u=l||n.map((d,p)=>Math.floor(d*s[p]));return[s,u]},ml=(e,t,n)=>{let s=Array.from(e.floatData);return Ln(s,t,n),s},bl=(e,t,n,s)=>{let l=t.length,u=new Array(l);for(let d=0,p=l;d<p;d++)if(t[d]===0){if(e[d]!==0)throw new Error("Input dim is zero but required output dim is non-zero.");u[d]=1}else u[d]=e[d]/t[d];return Ln(u,n,s),u}}),Gm,yl,M1=I(()=>{"use strict";Sr(),Gm=(e,t)=>(yl(t),[new Ue([t[0].dims.length],"int32",void 0,void 0,new Int32Array(t[0].dims))]),yl=e=>{if(!e||e.length!==1)throw new Error("Shape requires 1 input.")}}),wn,Hm,Wm,Oi,_l,Km,vl,wl,F1=I(()=>{"use strict";ze(),ti(),fe(),le(),wn={name:"Slice",inputNames:["A"],inputTypes:[0]},Hm=(e,t,n)=>(_l(t),[e.run({...wn,cacheHint:n.cacheKey,get:()=>Oi(e,t[0],n)},t)]),Wm=e=>{let t=e.attributes.getInts("starts"),n=e.attributes.getInts("ends"),s=e.attributes.getInts("axes",[]);return ve({starts:t,ends:n,axes:s})},Oi=(e,t,n)=>{let s=n.axes.length===0?t.dims.slice(0).map((i,a)=>a):n.axes,l=ee.normalizeAxes(s,t.dims.length),u=n.starts.map((i,a)=>i>t.dims[l[a]]-1?t.dims[l[a]]:ee.normalizeAxis(i,t.dims[l[a]])),d=n.ends.map((i,a)=>i>t.dims[l[a]]-1?t.dims[l[a]]:ee.normalizeAxis(i,t.dims[l[a]])),p=t.dims.slice(),o=[];for(let i=0;i<l.length;i++)p[l[i]]=d[i]-u[i],u[i]>0&&o.push(`outputIdx[${l[i]}] += ${u[i]};`);let r=`
      float process(int outputIdx[${p.length}]) {
        ${o.join(`
      `)}
        return _A(outputIdx);
      }`;return{...wn,output:{dims:p,type:t.type,textureType:0},shaderSource:r}},_l=e=>{if(!e||e.length!==1)throw new Error("Slice requires 1 input.");if(mn.indexOf(e[0].type)===-1)throw new Error("Invalid input type.")},Km=(e,t)=>{wl(t);let n=vl(e,t);return[e.run({...wn,cacheHint:n.cacheKey,get:()=>Oi(e,t[0],n)},[t[0]])]},vl=(e,t)=>{if(!e.session.isInitializer(t[1].dataId)||!e.session.isInitializer(t[2].dataId)||t.length>=4&&!e.session.isInitializer(t[3].dataId)||t.length>=5&&!e.session.isInitializer(t[4].dataId))throw new Error("dynamic slice attributes are not allowed");if(t.length>=5&&t[4].integerData.some(d=>d!==1))throw new Error("currently non-1 steps is not supported for Slice");let n=Array.from(t[1].integerData),s=Array.from(t[2].integerData),l=t.length>=4?Array.from(t[3].integerData):[],u=`${l};${n};${s}`;return{starts:n,ends:s,axes:l,cacheKey:u}},wl=e=>{if(!e||e.length<3||e.length>5)throw new Error("Invalid input number.");if(e[1].type!=="int32"||e[1].dims.length!==1)throw new Error("Invalid input type.");if(e[2].type!=="int32"||e[2].dims.length!==1)throw new Error("Invalid input type.");if(e.length>=4&&(e[3].type!=="int32"||e[3].dims.length!==1))throw new Error("Invalid input type.");if(e.length>=5&&(e[4].type!=="int32"||e[4].dims.length!==1))throw new Error("Invalid input type.")}}),Ei,Pi,Ai,Xm,Zm,Jm,Qm,ki,xl,$l,Tl,Di,L1=I(()=>{"use strict";ze(),fe(),$e(),le(),Xa(),Ei={name:"SoftmaxComputeMax",inputNames:["A"],inputTypes:[0]},Pi={name:"SoftmaxComputeScale",inputNames:["A","Max"],inputTypes:[0,0]},Ai={name:"SoftMax",inputNames:["A","Max","Norm"],inputTypes:[0,0,0]},Xm=(e,t,n)=>{Di(t);let s=t[0].dims.slice(),l=ee.normalizeAxis(n.axis,s.length),u=ee.sizeToDimension(s,l),d=ee.sizeFromDimension(s,l);return ki(e,t,n,u,d)},Zm=e=>ve({axis:e.attributes.getInt("axis",1)}),Jm=e=>ve({axis:e.attributes.getInt("axis",-1)}),Qm=(e,t,n)=>{Di(t);let s=t[0].dims.slice(),l=ee.normalizeAxis(n.axis,s.length),u=s.length,d=l!==u-1,p=[],o=[],r=[],i;d&&(o=Array.from({length:u}).map((f,g)=>g),o[l]=u-1,o[u-1]=l,o.map(f=>p.push(s[f])),i=ve({perm:o}),r=dn(e,t,i));let a=d?ee.sizeToDimension(p,u-1):ee.sizeToDimension(s,u-1),c=d?ee.sizeFromDimension(p,u-1):ee.sizeFromDimension(s,u-1),h=ki(e,d?r:t,n,a,c);return d?dn(e,h,i):h},ki=(e,t,n,s,l)=>{let u=xl(e,t[0],s,l,[s]),d=e.run({...Ei,cacheHint:n.cacheKey,get:()=>u},t),p=$l(e,t[0],s,l,u.output.dims,[s]),o=e.run({...Pi,cacheHint:n.cacheKey,get:()=>p},[t[0],d]),r=Tl(e,t[0],s,l,u.output.dims,p.output.dims);return[e.run({...Ai,cacheHint:n.cacheKey,get:()=>r},[t[0],d,o])]},xl=(e,t,n,s,l)=>{let[u,d]=e.calculateTextureWidthAndHeight(t.dims,0),p=l.length;if(n<1||s<1)throw new Error("Logical row count N and feature count D must be greater than or equal to 1");if(l.length!==1)throw new Error("Dimensionality of the output should be 1");if(l[0]!==n)throw new Error("Shape of the output should be equal to logical row count");let o=se(e.session.backend.glContext.version),r=`
      float process(int[${p}] indices) {
        int logical_row_start_offset = indices[0] * ${s};

        float max = getColorAsFloat(${o.texture2D}(A, offsetToCoords(logical_row_start_offset, ${u},
        ${d} )));
        for(int i=1; i<${s}; ++i)
        {
          float current = getColorAsFloat(${o.texture2D}(A, offsetToCoords(logical_row_start_offset + i,
            ${u}, ${d})));
          if(current > max)
          max = current;
        }

        return max;
      }`;return{...Ei,output:{dims:l,type:t.type,textureType:0},shaderSource:r}},$l=(e,t,n,s,l,u)=>{let[d,p]=e.calculateTextureWidthAndHeight(t.dims,0),o=u.length;if(n<1||s<1)throw new Error("Logical row count N and feature count D must be greater than or equal to 1");if(u.length!==1)throw new Error("Dimensionality of the output should be 1");if(u[0]!==n)throw new Error("Shape of the output should be equal to logical row count");if(l.length!==1)throw new Error("Dimensionality of the intermediate results should be 1");if(l[0]!==n)throw new Error("Shape of the intermediate results should be equal to logical row count");let r=se(e.session.backend.glContext.version),i=`
      float process(int[${o}] indices) {
        int logical_row_start_offset = indices[0] * ${s};

        float norm_factor = 0.0;
        float max = _Max(indices);
        for(int i=0; i<${s}; ++i)
        {
          norm_factor += exp(getColorAsFloat(${r.texture2D}(A, offsetToCoords(logical_row_start_offset + i,
            ${d}, ${p}))) - max);
        }

        return norm_factor;
      }`;return{...Pi,output:{dims:u,type:t.type,textureType:0},shaderSource:i}},Tl=(e,t,n,s,l,u)=>{let[d,p]=e.calculateTextureWidthAndHeight(t.dims,0),o=t.dims.length;if(n<1||s<1)throw new Error("Logical row count N and feature count D must be greater than or equal to 1");if(l.length!==1||u.length!==1)throw new Error("Dimensionality of the intermediate results should be 1");if(l[0]!==n||u[0]!==n)throw new Error("Shape of the intermediate results should be equal to logical row count");let r=`
      float process(int[${o}] indices) {

      // get offset of current logical tensor index from the 2-D texture coordinates (TexCoords)
      int offset = coordsToOffset(TexCoords, ${d}, ${p});

      //determine the logical row for this index
      int logical_row_index[1];
      logical_row_index[0] = offset / ${s};

      float norm_factor = _Norm(logical_row_index);

      // avoid possible division by 0
      // if norm_facor is 0, all elements are zero
      // if so, return 0
      if(norm_factor == 0.0)
        return 0.0;

      return exp(_A(indices) - _Max(logical_row_index)) / norm_factor;
    }`;return{...Ai,output:{dims:t.dims,type:t.type,textureType:0},shaderSource:r}},Di=e=>{if(!e||e.length!==1)throw new Error("Softmax requires 1 input.");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type")}}),zi,Ym,eb,Il,Sl,Ol,V1=I(()=>{"use strict";ze(),fe(),le(),zi={name:"Split",inputNames:["A"],inputTypes:[0]},Ym=(e,t,n)=>{Ol(t);let s=ee.normalizeAxis(n.axis,t[0].dims.length),l=Il(e,t,s,n),u=[];for(let d=0;d<l;++d)u.push(e.run({...zi,cacheHint:`${n.cacheKey};${d}`,get:()=>Sl(e,t[0],n,s,d)},t));return u},eb=e=>{let t=e.attributes.getInt("axis",0),n=e.attributes.getInts("split",[]),s=e.outputs.length;return ve({axis:t,split:n,numOutputs:s})},Il=(e,t,n,s)=>{let[,l]=ta.splitShape(t[0].dims,n,s.split,s.numOutputs);return l.length},Sl=(e,t,n,s,l)=>{let[u,d]=ta.splitShape(t.dims,s,n.split,n.numOutputs),p=d[l],o=u[l],r=`
      float process(int indices[${o.length}]) {
        indices[${s}] += ${p};
        return _A(indices);
      }
    `;return{...zi,cacheHint:`${n.cacheKey}:${l}`,output:{dims:o,type:t.type,textureType:0},shaderSource:r}},Ol=e=>{if(!e||e.length!==1)throw new Error("Split requires one input.");if(e[0].type!=="int8"&&e[0].type!=="uint8"&&e[0].type!=="int16"&&e[0].type!=="uint16"&&e[0].type!=="int32"&&e[0].type!=="uint32"&&e[0].type!=="float32"&&e[0].type!=="float64"&&e[0].type!=="bool")throw new Error("Invalid input type.")}}),ya,tb,rb,El,Pl,U1=I(()=>{"use strict";fe(),ya=(e,t,n)=>{El(t);let s=ee.squeezeShape(t[0].dims,n);return[e.reshapeUnpacked(t[0],s)]},tb=(e,t)=>(Pl(t),ya(e,[t[0]],Array.from(t[1].integerData))),rb=e=>e.attributes.getInts("axes"),El=e=>{if(!e||e.length!==1)throw new Error("Squeeze requires 1 input.");if(e[0].type==="string")throw new Error("invalid input tensor types.")},Pl=e=>{if(!e||e.length!==2)throw new Error("Squeeze requires 2 inputs.");if(e[1].type!=="int32")throw new Error("Invalid input type.")}}),nb,Al,kl,q1=I(()=>{"use strict";$e(),le(),nb=(e,t)=>{kl(t);let n={name:"Sum",inputNames:t.map((s,l)=>`X${l}`),inputTypes:new Array(t.length).fill(0)};return[e.run({...n,get:()=>Al(e,t,n)},t)]},Al=(e,t,n)=>{let s=se(e.session.backend.glContext.version),l=t[0].dims.slice(),u=`
      void main() {
        vec4 result = ${t.map((d,p)=>`${s.texture2D}(X${p},TexCoords)`).join(" + ")};
        ${s.output} = result;
      }
    `;return{...n,output:{dims:l,type:t[0].type,textureType:0},hasMain:!0,shaderSource:u}},kl=e=>{if(!e||e.length===0)throw new Error("Sum requires inputs.");let t=e[0].dims.length;for(let n=1;n<e.length;n++){if(t!==e[n].dims.length)throw new Error("Input shapes are mismatched.");for(let s=0;s<t;s++)if(e[0].dims[s]!==e[n].dims[s])throw new Error("Input shapes are not matched.")}if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type.");for(let n=1;n<e.length;n++)if(e[0].type!==e[n].type)throw new Error("Input types are not matched.")}}),ib,Dl,zl,G1=I(()=>{"use strict";ti(),le(),ib=(e,t)=>{zl(t);let n={name:"Tile",inputNames:["A"],inputTypes:[0]};return[e.run({...n,get:()=>Dl(e,t,n)},t)]},Dl=(e,t,n)=>{let s=t[0].dims.slice(),l=new Array(s.length),u=[];for(let o=0;o<s.length;o++)l[o]=s[o]*t[1].numberData[o],u.push(`inputIdx[${o}] = int(mod(float(outputIdx[${o}]), ${s[o]}.));`);let d=l.length,p=`
      float process(int outputIdx[${d}]) {
        int inputIdx[${d}];
        ${u.join(`
`)}
        return _A(inputIdx);
      }
    `;return{...n,output:{dims:l,type:t[0].type,textureType:0},shaderSource:p}},zl=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 input.");if(e[1].dims.length!==1)throw new Error("The second input shape must 1 dimension.");if(e[1].dims[0]!==e[0].dims.length)throw new Error("Invalid input shape.");if(mn.indexOf(e[0].type)===-1)throw new Error("Invalid input type.");if(e[1].type!=="int32"&&e[1].type!=="int16")throw new Error("Invalid repeat type.")}}),_a,ob,ab,Nl,Cl,H1=I(()=>{"use strict";fe(),_a=(e,t,n)=>{Nl(t);let s=ee.unsqueezeShape(t[0].dims,n);return[e.reshapeUnpacked(t[0],s)]},ob=(e,t)=>(Cl(t),_a(e,[t[0]],Array.from(t[1].integerData))),ab=e=>e.attributes.getInts("axes"),Nl=e=>{if(!e||e.length!==1)throw new Error("Unsqueeze requires 1 input.");if(e[0].type==="string")throw new Error("invalid input tensor types.")},Cl=e=>{if(!e||e.length!==2)throw new Error("Unsqueeze requires 2 inputs.");if(e[1].type!=="int32")throw new Error("Invalid input type.")}}),sb,W1=I(()=>{"use strict";Nw(),Kw(),Xw(),Jw(),Ka(),T1(),I1(),S1(),O1(),E1(),P1(),A1(),z1(),Ha(),N1(),C1(),R1(),B1(),j1(),M1(),F1(),L1(),V1(),U1(),q1(),G1(),Xa(),Hg(),H1(),Vm(),sb=[["Abs","","6+",$g],["Acos","","7+",Tg],["Add","","7+",ng],["And","","7+",ig],["Asin","","7+",Ig],["Atan","","7+",Sg],["AveragePool","","7+",Im,Sm],["BatchNormalization","","7+",Yf,eg],["Cast","","6+",gg,mg],["Ceil","","6+",Pg],["Clip","","6-10",ua,Og],["Clip","","11+",Eg],["Concat","","4+",yg,_g],["Conv","","1+",pa,ca],["ConvTranspose","","1+",om,am],["Cos","","7+",Ag],["Div","","7+",og],["Dropout","","7+",la],["DepthToSpace","","1+",um,lm],["Equal","","7+",ag],["Elu","","6+",kg,Dg],["Exp","","6+",zg],["Flatten","","1+",dm,pm],["Floor","","6+",Ng],["FusedConv","com.microsoft","1+",pa,ca],["Gather","","1+",cm,hm],["Gemm","","7-10",ha,fm],["Gemm","","11+",ha,gm],["GlobalAveragePool","","1+",Om,Em],["GlobalMaxPool","","1+",km],["Greater","","7+",sg],["Identity","","1+",la],["ImageScaler","","1+",mm,bm],["InstanceNormalization","","6+",ym,_m],["LeakyRelu","","6+",Cg,Rg],["Less","","7+",ug],["LRN","","1+",vm,wm],["Log","","6+",Bg],["MatMul","","1+",Jg,Qg],["MaxPool","","1+",Pm,Am],["Mul","","7+",lg],["Neg","","6+",jg],["Not","","1+",Mg],["Or","","7+",dg],["Pad","","2-10",fa,xm],["Pad","","11+",$m,Tm],["Pow","","7+",pg],["PRelu","","7+",cg],["ReduceLogSum","","1+",Bm,At],["ReduceMax","","1+",Nm,At],["ReduceMean","","1+",zm,At],["ReduceMin","","1+",Cm,At],["ReduceProd","","1+",Rm,At],["ReduceSum","","1-12",Dm,At],["ReduceSumSquare","","1+",jm,At],["Relu","","6+",Fg],["Reshape","","5+",Mm],["Resize","","10",ba,Um],["Resize","","11+",ba,qm],["Shape","","1+",Gm],["Sigmoid","","6+",Lg],["Sin","","7+",Vg],["Slice","","10+",Km],["Slice","","1-9",Hm,Wm],["Softmax","","1-12",Xm,Zm],["Softmax","","13+",Qm,Jm],["Split","","2-12",Ym,eb],["Sqrt","","6+",Ug],["Squeeze","","1-12",ya,rb],["Squeeze","","13+",tb],["Sub","","7+",hg],["Sum","","6+",nb],["Tan","","7+",qg],["Tanh","","6+",Gg],["Tile","","6+",ib],["Transpose","","1+",dn,sm],["Upsample","","7-8",ga,Fm],["Upsample","","9",ga,Lm],["Unsqueeze","","1-12",_a,ab],["Unsqueeze","","13+",ob],["Xor","","7+",fg]]});function K1(e){let t={},n;for(;(n=va.exec(e))!==null;){let s=n[3].split(",").map(l=>{let u=l.trim().split(" ");return u&&u.length===2?{type:u[0],name:u[1]}:null}).filter(l=>l!==null);t[n[2]]={params:s,body:n[4]}}for(let s in t){let l=ub.replace("__FUNC__",s),u=new RegExp(l,"gm");for(;(n=u.exec(e))!==null;){let d=n[1],p=n[2],o=n[3].split(","),r=d?`${d} ${p};`:"",i=t[s].body,a="";t[s].params.forEach((h,f)=>{h&&(a+=`${h.type} ${h.name} = ${o[f]};
`)}),i=`${a}
 ${i}`,i=i.replace("return",`${p} = `);let c=`
      ${r}
      {
        ${i}
      }
      `;e=e.replace(n[0],c)}}return e=e.replace(va,""),e}var va,ub,X1=I(()=>{"use strict";va=/@inline[\s\n\r]+(\w+)[\s\n\r]+([0-9a-zA-Z_]+)\s*\(([^)]*)\)\s*{(([^}]|[\n\r])*)}/gm,ub="(\\w+)?\\s+([_0-9a-zA-Z]+)\\s+=\\s+__FUNC__\\((.*)\\)\\s*;"});function Zr(e,t){let n=[],s=[];for(let l=0;l<e.length;++l)e[l]!==1&&(n.push(e[l]),s.push(l));return{newShape:n,keptDims:s}}function Z1(e){if(e.length===0)return 1;let t=e[0];for(let n=1;n<e.length;n++)t*=e[n];return t}function Rl(e){let t=Math.ceil(Math.sqrt(e));return[t,Math.ceil(e/t)]}var lb,db=I(()=>{"use strict";ut(),fe(),lb=class{constructor(e){this.maxTextureSize=e}computeTextureWH(e,t){let n=this.computeTexture(e,t);return t&&t.isPacked&&(n[0]/=2,n[1]/=2),t&&t.reverseWH?[n[1],n[0]]:n}computeTexture(e,t){let n=t&&t.isPacked;if(e.length===0)return n?[2,2]:[1,1];let s=this.maxTextureSize;if(t&&t.breakAxis!==void 0){let d=t.breakAxis>=e.length?1:e.slice(t.breakAxis).reduce((o,r)=>o*r),p=t.breakAxis<=0?1:e.slice(0,t.breakAxis).reduce((o,r)=>o*r);if(d>s||p>s)Ie.verbose("TextureLayout",`Given width/height preferences were unattainable: shape:${e}, breakAxis:${t.breakAxis}`);else return[d,p]}let l=e.slice(0);n&&(s=s*2,l=l.map((d,p)=>p>=l.length-2?l[p]%2===0?l[p]:l[p]+1:l[p]),l.length===1&&(l=[2,l[0]])),l.length!==2&&(l=Zr(l).newShape);let u=Z1(l);return l.length<=1&&u<=s?[1,u]:l.length===2&&l[0]<=s&&l[1]<=s?l:l.length===3&&l[0]*l[1]<=s&&l[2]<=s?[l[0]*l[1],l[2]]:l.length===3&&l[0]<=s&&l[1]*l[2]<=s?[l[0],l[1]*l[2]]:l.length===4&&l[0]*l[1]*l[2]<=s&&l[3]<=s?[l[0]*l[1]*l[2],l[3]]:l.length===4&&l[0]<=s&&l[1]*l[2]*l[3]<=s?[l[0],l[1]*l[2]*l[3]]:n?Rl(u/4).map(d=>d*2):Rl(u)}}}),pb,J1=I(()=>{"use strict";fe(),Bt(),$e(),db(),yt(),pb=class extends Er{constructor(e){super(e)}getFunctions(){return{...this.offsetToCoords(),...this.coordsToOffset(),...this.toVec(),...this.valueFrom(),...this.getCommonUtilFuncs(),...this.getInputsSamplingSnippets(),...this.getOutputSamplingSnippet()}}getCustomTypes(){return{}}offsetToCoords(){let e="offsetToCoords";return{offsetToCoords:new F(`
      vec2 ${e}(int offset, int width, int height) {
        int t = offset / width;
        int s = offset - t*width;
        vec2 coords = (vec2(s,t) + vec2(0.5,0.5)) / vec2(width, height);
        return coords;
      }
      `)}}coordsToOffset(){let e="coordsToOffset";return{coordsToOffset:new F(`
      int ${e}(vec2 coords, int width, int height) {
        float s = coords.s * float(width);
        float t = coords.t * float(height);
        int offset = int(t) * width + int(s);
        return offset;
      }
      `)}}getOutputSamplingSnippet(){let e=this.context.outputTextureLayout;return e.isPacked?this.getPackedOutputSamplingSnippet(e):this.getUnpackedOutputSamplingSnippet(e)}getPackedOutputSamplingSnippet(e){let t=e.unpackedShape,n=[e.width,e.height],s={},l="getOutputCoords";switch(t.length){case 0:s[l]=this.getOutputScalarCoords();break;case 1:s[l]=this.getOutputPacked1DCoords(t,n);break;case 2:s[l]=this.getOutputPacked2DCoords(t,n);break;case 3:s[l]=this.getOutputPacked3DCoords(t,n);break;default:s[l]=this.getOutputPackedNDCoords(t,n)}let u=`
      void setOutput(vec4 val) {
        ${se(this.context.glContext.version).output} = val;
      }
    `,d="floatTextureSetRGBA";return s[d]=new F(u),s}getUnpackedOutputSamplingSnippet(e){let t=e.unpackedShape,n=[e.width,e.height],s={},l="getOutputCoords";switch(t.length){case 0:s[l]=this.getOutputScalarCoords();break;case 1:s[l]=this.getOutputUnpacked1DCoords(t,n);break;case 2:s[l]=this.getOutputUnpacked2DCoords(t,n);break;case 3:s[l]=this.getOutputUnpacked3DCoords(t,n);break;case 4:s[l]=this.getOutputUnpacked4DCoords(t,n);break;case 5:s[l]=this.getOutputUnpacked5DCoords(t,n);break;case 6:s[l]=this.getOutputUnpacked6DCoords(t,n);break;default:throw new Error(`Unsupported output dimensionality: ${t.length}`)}let u=`
        void setOutput(float val) {
          ${se(this.context.glContext.version).output} = vec4(val, 0, 0, 0);
        }
    `,d="floatTextureSetR";return s[d]=new F(u),s}getOutputScalarCoords(){return new F(`
      int getOutputCoords() {
        return 0;
      }
    `)}getOutputPacked1DCoords(e,t){let n=t,s="";return n[0]===1?(s=`
          int getOutputCoords() {
            return 2 * int(TexCoords.y * ${n[1]}.0);
          }
        `,new F(s)):n[1]===1?(s=`
          int getOutputCoords() {
            return 2 * int(TexCoords.x * ${n[0]}.0);
          }
        `,new F(s)):(s=`
        int getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                 vec2(${n[0]}, ${n[1]}));
          return 2 * (resTexRC.y * ${n[0]} + resTexRC.x);
        }
      `,new F(s))}getOutputPacked2DCoords(e,t){let n="";if(Kr.arraysEqual(e,t))return n=`
        ivec2 getOutputCoords() {
          return 2 * ivec2(TexCoords.xy * vec2(${t[0]}, ${t[1]}));
        }
      `,new F(n);let s=t,l=Math.ceil(e[1]/2);return n=`
        ivec2 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${s[0]}, ${s[1]}));

          int index = resTexRC.y * ${s[0]} + resTexRC.x;

          // reverse r and c order for packed texture
          int r = imod(index, ${l}) * 2;
          int c = 2 * (index / ${l});

          return ivec2(r, c);
        }
      `,new F(n)}getOutputPacked3DCoords(e,t){let n=[t[0],t[1]],s=Math.ceil(e[2]/2),l=s*Math.ceil(e[1]/2),u=`
        ivec3 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${n[0]}, ${n[1]}));
          int index = resTexRC.y * ${n[0]} + resTexRC.x;

          int b = index / ${l};
          index -= b * ${l};

          // reverse r and c order for packed texture
          int r = imod(index, ${s}) * 2;
          int c = 2 * (index / ${s});

          return ivec3(b, r, c);
        }
      `;return new F(u)}getOutputPackedNDCoords(e,t){let n=[t[0],t[1]],s=Math.ceil(e[e.length-1]/2),l=s*Math.ceil(e[e.length-2]/2),u=l,d="",p="b, r, c";for(let r=2;r<e.length-1;r++)u*=e[e.length-r-1],d=`
      int b${r} = index / ${u};
      index -= b${r} * ${u};
    `+d,p=`b${r}, `+p;let o=`
      ivec${e.length} getOutputCoords() {
        ivec2 resTexRC = ivec2(TexCoords.xy *
                              vec2(${n[0]}, ${n[1]}));
        int index = resTexRC.y * ${n[0]} + resTexRC.x;

        ${d}

        int b = index / ${l};
        index -= b * ${l};

        // reverse r and c order for packed texture
        int r = imod(index, ${s}) * 2;
        int c = 2 * (index / ${s});

        return ivec${e.length}(${p});
      }
    `;return new F(o)}getOutputUnpacked1DCoords(e,t){let n=`
        int getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          return resTexRC.y * ${t[0]} + resTexRC.x;
        }
      `;return new F(n)}getOutputUnpacked2DCoords(e,t){let n=`
        ivec2 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          int index = resTexRC.y * ${t[0]} + resTexRC.x;
          int r = index / ${e[1]};
          int c = index - r * ${e[1]};
          return ivec2(r, c);
        }
      `;return new F(n)}getOutputUnpacked3DCoords(e,t){let n="",s=e.length,l=null;s<2&&(l=[]),l=new Array(s-1),l[s-2]=e[s-1];for(let p=s-3;p>=0;--p)l[p]=l[p+1]*e[p+1];let u=["r","c","d"],d=l.map((p,o)=>{let r=`int ${u[o]} = index / ${p}`,i=o===l.length-1?`int ${u[o+1]} = index - ${u[o]} * ${p}`:`index -= ${u[o]} * ${p}`;return`${r}; ${i};`}).join("");return n=`
        ivec3 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          int index = resTexRC.y * ${t[0]} + resTexRC.x;
          ${d}
          return ivec3(r, c, d);
        }
      `,new F(n)}getOutputUnpacked4DCoords(e,t){let n="",s=e.length,l=null;s<2&&(l=[]),l=new Array(s-1),l[s-2]=e[s-1];for(let p=s-3;p>=0;--p)l[p]=l[p+1]*e[p+1];let u=["r","c","d","d2"],d=l.map((p,o)=>{let r=`int ${u[o]} = index / ${p}`,i=o===l.length-1?`int ${u[o+1]} = index - ${u[o]} * ${p}`:`index -= ${u[o]} * ${p}`;return`${r}; ${i};`}).join("");return n=`
      ivec4 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          int index = resTexRC.y * ${t[0]} + resTexRC.x;
          ${d}
          return ivec4(r, c, d, d2);
        }
      `,new F(n)}getOutputUnpacked5DCoords(e,t){let n="",s=e.length,l=null;s<2&&(l=[]),l=new Array(s-1),l[s-2]=e[s-1];for(let p=s-3;p>=0;--p)l[p]=l[p+1]*e[p+1];let u=["r","c","d","d2","d3"],d=l.map((p,o)=>{let r=`int ${u[o]} = index / ${p}`,i=o===l.length-1?`int ${u[o+1]} = index - ${u[o]} * ${p}`:`index -= ${u[o]} * ${p}`;return`${r}; ${i};`}).join("");return n=`
      ivec5 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          int index = resTexRC.y * ${t[0]} + resTexRC.x;
          ${d}
          return ivec5(r, c, d, d2, d3);
        }
      `,new F(n)}getOutputUnpacked6DCoords(e,t){let n="",s=e.length,l=null;s<2&&(l=[]),l=new Array(s-1),l[s-2]=e[s-1];for(let p=s-3;p>=0;--p)l[p]=l[p+1]*e[p+1];let u=["r","c","d","d2","d3","d4"],d=l.map((p,o)=>{let r=`int ${u[o]} = index / ${p}`,i=o===l.length-1?`int ${u[o+1]} = index - ${u[o]} * ${p}`:`index -= ${u[o]} * ${p}`;return`${r}; ${i};`}).join("");return n=`
     ivec6 getOutputCoords() {
         ivec2 resTexRC = ivec2(TexCoords.xy *
                               vec2(${t[0]}, ${t[1]}));
         int index = resTexRC.y * ${t[0]} + resTexRC.x;
         ${d}
         return ivec6(r, c, d, d2, d3, d4);
       }
     `,new F(n)}getCommonUtilFuncs(){let e={},t="uvFromFlat";e[t]=new F(`
    vec2 uvFromFlat(int texNumR, int texNumC, int index) {
      int texC = index / texNumR;
      int texR = index - texC * texNumR;
      // TODO: swap texR, texC order in following function so row is corresponding to u and column is corresponding to
      //       v.
      return (vec2(texR, texC) + halfCR) / vec2(texNumR, texNumC);
    }
    `),t="packedUVfrom1D",e[t]=new F(`
      vec2 packedUVfrom1D(int texNumR, int texNumC, int index) {
        int texelIndex = index / 2;
        int texR = texelIndex / texNumC;
        int texC = texelIndex - texR * texNumC;
        return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
      }
      `),t="packedUVfrom2D",e[t]=new F(`
      vec2 packedUVfrom2D(int texNumR, int texNumC, int texelsInLogicalRow, int row, int col) {
        int texelIndex = (row / 2) * texelsInLogicalRow + (col / 2);
        int texR = texelIndex / texNumC;
        int texC = texelIndex - texR * texNumC;
        return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
      }
      `),t="packedUVfrom3D",e[t]=new F(`
      vec2 packedUVfrom3D(int texNumR, int texNumC,
          int texelsInBatch, int texelsInLogicalRow, int b,
          int row, int col) {
        int index = b * texelsInBatch + (row / 2) * texelsInLogicalRow + (col / 2);
        int texR = index / texNumC;
        int texC = index - texR * texNumC;
        return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
      }
      `),t="sampleTexture";let n=se(this.context.glContext.version);return e[t]=new F(`
        float sampleTexture(sampler2D textureSampler, vec2 uv) {
            return ${n.texture2D}(textureSampler, uv).r;
        }`),e}getInputsSamplingSnippets(){let e={},t=this.context.outputTextureLayout;return this.context.programInfo.inputNames.forEach((n,s)=>{let l=this.context.inputTextureLayouts[s],u=ci(n);l.isPacked?e[u]=this.getPackedSamplerFromInput(u,n,l):e[u]=this.getUnpackedSamplerFromInput(u,n,l);let d=_w(n);l.unpackedShape.length<=t.unpackedShape.length&&(l.isPacked?e[d]=this.getPackedSamplerAtOutputCoords(d,l,t,n):e[d]=this.getUnpackedSamplerAtOutputCoords(d,l,t,n))}),e}getPackedSamplerAtOutputCoords(e,t,n,s){let l=t.unpackedShape,u=n.unpackedShape,d=ci(s),p=l.length,o=u.length,r=ct.getBroadcastDims(l,u),i=Ct(o),a=o-p,c,h=xr();p===0?c="":o<2&&r.length>=1?c="coords = 0;":c=r.map(w=>`coords.${h[w+a]} = 0;`).join(`
`);let f="";o<2&&p>0?f="coords":f=l.map((w,x)=>`coords.${h[x+a]}`).join(", ");let g="return outputValue;",b=ee.size(l)===1,y=ee.size(u)===1;if(p===1&&!b&&!y)g=`
        return vec4(outputValue.xy, outputValue.xy);
      `;else if(b&&!y)o===1?g=`
          return vec4(outputValue.x, outputValue.x, 0., 0.);
        `:g=`
          return vec4(outputValue.x);
        `;else if(r.length){let w=p-2,x=p-1;r.indexOf(w)>-1&&r.indexOf(x)>-1?g="return vec4(outputValue.x);":r.indexOf(w)>-1?g="return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);":r.indexOf(x)>-1&&(g="return vec4(outputValue.xx, outputValue.zz);")}let m=`
        int lastDim = coords.${h[o-1]};
        coords.${h[o-1]} = coords.${h[o-2]};
        coords.${h[o-2]} = lastDim;
      `,v=`
      vec4 ${e}() {
        ${i} coords = getOutputCoords();
        ${m}
        ${c}
        vec4 outputValue = ${d}(${f});
        ${g}
      }
    `;return new F(v,["coordinates.getOutputCoords"])}getUnpackedSamplerAtOutputCoords(e,t,n,s){let l=[n.width,n.height],u=[t.width,t.height],d=t.unpackedShape.length,p=n.unpackedShape.length,o=t.unpackedShape,r=n.unpackedShape,i=ci(s);if(d===p&&Kr.arraysEqual(u,l)){let m=`
          float ${e}() {
            return sampleTexture(${s}, TexCoords);
          }
        `;return new F(m,["coordinates.sampleTexture"])}let a=Ct(p),c=ct.getBroadcastDims(o,r),h=p-d,f,g=xr();d===0?f="":p<2&&c.length>=1?f="coords = 0;":f=c.map(m=>`coords.${g[m+h]} = 0;`).join(`
`);let b="";p<2&&d>0?b="coords":b=t.unpackedShape.map((m,v)=>`coords.${g[v+h]}`).join(", ");let y=`
        float ${e}() {
          ${a} coords = getOutputCoords();
          ${f}
          return ${i}(${b});
        }
      `;return new F(y,["coordinates.getOutputCoords"])}getPackedSamplerFromInput(e,t,n){switch(n.unpackedShape.length){case 0:return this.getPackedSamplerScalar(e,t);case 1:return this.getPackedSampler1D(e,t,n);case 2:return this.getPackedSampler2D(e,t,n);case 3:return this.getPackedSampler3D(e,t,n);default:return this.getPackedSamplerND(e,t,n)}}getUnpackedSamplerFromInput(e,t,n){let s=n.unpackedShape;switch(s.length){case 0:return this.getUnpackedSamplerScalar(e,t,n);case 1:return this.getUnpackedSampler1D(e,t,n);case 2:return this.getUnpackedSampler2D(e,t,n);case 3:return this.getUnpackedSampler3D(e,t,n);case 4:return this.getUnpackedSampler4D(e,t,n);case 5:return this.getUnpackedSampler5D(e,t,n);case 6:return this.getUnpackedSampler6D(e,t,n);default:throw new Error(`Unsupported dimension ${s.length}-D`)}}getPackedSamplerScalar(e,t){let n=se(this.context.glContext.version),s=`
          vec4 ${e}() {
            return ${n.texture2D}(${t}, halfCR);
          }
        `;return new F(s)}getPackedSampler1D(e,t,n){let s=[n.width,n.height],l=[s[1],s[0]],u=se(this.context.glContext.version),d=`vec4 ${e}(int index) {
      vec2 uv = packedUVfrom1D(
      ${l[0]}, ${l[1]}, index);
      return ${u.texture2D}(${t}, uv);
    }`;return new F(d,["coordinates.packedUVfrom1D"])}getPackedSampler2D(e,t,n){let s=n.unpackedShape,l=[n.width,n.height],u=se(this.context.glContext.version),d=l[0],p=l[1];if(l!=null&&Kr.arraysEqual(s,l)){let a=`vec4 ${e}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${p}.0, ${d}.0);
        return ${u.texture2D}(${t}, uv);
      }`;return new F(a)}let o=l,r=Math.ceil(s[1]/2),i=`vec4 ${e}(int row, int col) {
      vec2 uv = packedUVfrom2D(${o[1]}, ${o[0]}, ${r}, row, col);
      return ${u.texture2D}(${t}, uv);
    }`;return new F(i,["coordinates.packedUVfrom2D"])}getPackedSampler3D(e,t,n){let s=n.unpackedShape,l=[n.width,n.height],u=[l[0],l[1]],d=se(this.context.glContext.version);if(s[0]===1){let c=s.slice(1),h=[1,2],f=Dr(s,c),g=["b","row","col"],b=JSON.parse(JSON.stringify(n));b.unpackedShape=f;let y=this.getPackedSamplerFromInput(e,t,b),m=`${y.routineBody}
      vec4 ${e}(int b, int row, int col) {
        return ${e}(${zr(g,h)});
      } `;return new F(m,y.dependencies)}let p=u[0],o=u[1],r=Math.ceil(s[2]/2),i=r*Math.ceil(s[1]/2),a=`vec4 ${e}(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        ${o}, ${p}, ${i}, ${r}, b, row, col);
      return ${d.texture2D}(${t}, uv);}`;return new F(a,["coordinates.packedUVfrom3D"])}getPackedSamplerND(e,t,n){let s=n.unpackedShape,l=s.length,u=[n.width,n.height],d=se(this.context.glContext.version),p=[u[0],u[1]],o=p[1],r=p[0],i=Math.ceil(s[l-1]/2),a=i*Math.ceil(s[l-2]/2),c="int b, int row, int col",h=`b * ${a} + (row / 2) * ${i} + (col / 2)`;for(let g=2;g<l-1;g++)c=`int b${g}, `+c,a*=s[l-g-1],h=`b${g} * ${a} + `+h;let f=`vec4 ${e}(${c}) {
      int index = ${h};
      int texR = index / ${r};
      int texC = index - texR * ${r};
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${r}, ${o});
      return ${d.texture2D}(${t}, uv);
    }`;return new F(f)}getUnpackedSamplerScalar(e,t,n){let[s,l]=[n.width,n.height];if(s===1&&l===1){let d=`
          float ${e}() {
            return sampleTexture(${t}, halfCR);
          }
        `;return new F(d,["coordinates.sampleTexture"])}let u=`
        float ${e}() {
          int offset_${t} = coordsToOffset(TexCoords, ${s}, ${l});
          vec2 uv = uvFromFlat(${s}, ${l}, offset_${t});
          return sampleTexture(${t}, uv);
        }
      `;return new F(u,["coordinates.uvFromFlat","coordinates.sampleTexture","coordinates.coordsToOffset"])}getUnpackedSampler1D(e,t,n){let s=n.width,l=n.height;if(l===1&&s===1){let d=`
        float ${e}(int index) {
          return sampleTexture(${t}, halfCR);
        }
      `;return new F(d,["coordinates.sampleTexture"])}if(l===1){let d=`
          float ${e}(int index) {
            vec2 uv = vec2((float(index) + 0.5) / ${s}.0, 0.5);
            return sampleTexture(${t}, uv);
          }
        `;return new F(d,["coordinates.sampleTexture"])}if(s===1){let d=`
          float ${e}(int index) {
            vec2 uv = vec2(0.5, (float(index) + 0.5) / ${l}.0);
            return sampleTexture(${t}, uv);
          }
        `;return new F(d,["coordinates.sampleTexture"])}let u=`
        float ${e}(int index) {
          vec2 uv = uvFromFlat(${s}, ${l}, index);
          return sampleTexture(${t}, uv);
        }
      `;return new F(u,["coordinates.uvFromFlat","coordinates.sampleTexture"])}getUnpackedSampler2D(e,t,n){let s=n.unpackedShape,l=[n.height,n.width];if(l!=null&&Kr.arraysEqual(s,l)){let a=l[1],c=l[0],h=`
          float ${e}(int row, int col) {
            vec2 uv = (vec2(row, col) + halfCR) / vec2(${a}.0, ${c}.0);
            return sampleTexture(${t}, uv);
          }
        `;return new F(h,["coordinates.sampleTexture"])}let{newShape:u,keptDims:d}=Zr(s),p=u;if(p.length<s.length){let a=Dr(s,p),c=JSON.parse(JSON.stringify(n));c.unpackedShape=a;let h=["col","row"],f=`
          ${this.getUnpackedSamplerFromInput(e,t,c).routineBody}
          float ${e}(int row, int col) {
            return ${e}(${zr(h,d)});
          }
        `;return new F(f,["coordinates.sampleTexture"])}let o=l[1],r=l[0];if(r===1){let a=`
          float ${e}(int row, int col) {
            int offset_${t} = coordsToOffset(TexCoords, ${o}, ${r});
            float index = dot(vec3(row, col, offset_${t}), vec3(${s[1]}, 1, 1));
            vec2 uv = vec2(0.5, (index + 0.5) / ${o}.0);
            return sampleTexture(${t}, uv);
          }
        `;return new F(a,["coordinates.sampleTexture","coordinates.coordsToOffset"])}if(o===1){let a=`
          float ${e}(int row, int col) {
            int offset_${t} = coordsToOffset(TexCoords, ${o}, ${r});
            float index = dot(vec3(row, col, offset_${t}), vec3(${s[1]}, 1, 1));
            vec2 uv = vec2((index + 0.5) / ${r}.0, 0.5);
            return sampleTexture(${t}, uv);
          }
        `;return new F(a,["coordinates.sampleTexture","coordinates.coordsToOffset"])}let i=`
        float ${e}(int row, int col) {
          int index = col * ${s[1]} + row;
          vec2 uv = uvFromFlat(${o}, ${r}, index);
          return sampleTexture(${t}, uv);
        }
      `;return new F(i,["coordinates.uvFromFlat","coordinates.sampleTexture","coordinates.coordsToOffset"])}getUnpackedSampler3D(e,t,n){let s=n.unpackedShape,l=s[1]*s[2],u=s[2],{newShape:d,keptDims:p}=Zr(s),o=d;if(o.length<s.length){let c=Dr(s,o),h=["batch","col","row"],f=JSON.parse(JSON.stringify(n));f.unpackedShape=c;let g=this.getUnpackedSamplerFromInput(e,t,f),b=p.reverse(),y=`
          ${g.routineBody}
          float ${e}(int batch, int row, int col) {
            return ${e}(${zr(h,b)});
          }
        `;return new F(y,g.dependencies)}let r=n.width,i=n.height,a=`
          float ${e}(int depth, int row, int col) {
            // Explicitly use integer operations as dot() only works on floats.
            int index = depth * ${l} + col * ${u} + row;
            vec2 uv = uvFromFlat(${r}, ${i}, index);
            return sampleTexture(${t}, uv);
          }
      `;return new F(a,["coordinates.uvFromFlat","coordinates.sampleTexture","coordinates.coordsToOffset"])}getUnpackedSampler4D(e,t,n){let s=n.unpackedShape,l=s[3],u=s[2]*l,d=s[1]*u,p=n.width,o=n.height,r=`
        float ${e}(int row, int col, int depth, int depth2) {
          int index = row * ${d} + col * ${u} +
              depth2 * ${l} + depth;
          vec2 uv = uvFromFlat(${p}, ${o}, index);
          return sampleTexture(${t}, uv);
        }
      `;return new F(r,["coordinates.uvFromFlat","coordinates.sampleTexture"])}getUnpackedSampler5D(e,t,n){let s=n.unpackedShape,l=s[4],u=s[3]*l,d=s[2]*u,p=s[1]*d,{newShape:o,keptDims:r}=Zr(s);if(o.length<s.length){let h=Dr(s,o),f=["row","col","depth","depth2","depth3"],g=JSON.parse(JSON.stringify(n));g.unpackedShape=h;let b=`
          ${this.getUnpackedSamplerFromInput(e,t,g).routineBody}
          float ${e}(int row, int col, int depth, int depth2, int depth3) {
            return ${e}(${zr(f,r)});
          }
        `;return new F(b,["coordinates.sampleTexture","coordinates.uvFromFlat"])}let i=n.width,a=n.height,c=`
        float ${e}(int row, int col, int depth, int depth2, int depth3) {
          int index = row * ${p} + col * ${d} + depth * ${u} +
          depth3 * ${l} + depth2;
          vec2 uv = uvFromFlat(${i}, ${a}, index);
          return sampleTexture(${t}, uv);
        }
      `;return new F(c,["coordinates.sampleTexture","coordinates.uvFromFlat"])}getUnpackedSampler6D(e,t,n){let s=n.unpackedShape,l=s[5],u=s[4]*l,d=s[3]*u,p=s[2]*d,o=s[1]*p,{newShape:r,keptDims:i}=Zr(s);if(r.length<s.length){let f=Dr(s,r),g=["row","col","depth","depth2","depth3","depth4"],b=JSON.parse(JSON.stringify(n));b.unpackedShape=f;let y=`
            ${this.getUnpackedSamplerFromInput(e,t,b).routineBody}
            float ${e}(int row, int col, int depth,
              int depth2, int depth3, int depth4) {
              return ${e}(${zr(g,i)});
            }
          `;return new F(y,["coordinates.sampleTexture","coordinates.uvFromFlat"])}let a=n.width,c=n.height,h=`
          float ${e}(int row, int col, int depth,
            int depth2, int depth3, int depth4) {
            int index = row * ${o} + col * ${p} + depth * ${d} +
            depth2 * ${u} + depth3 * ${l} + depth4;
            vec2 uv = uvFromFlat(${a}, ${c}, index);
            return sampleTexture(${t}, uv);
          }
        `;return new F(h,["coordinates.uvFromFlat","coordinates.sampleTexture","coordinates.coordsToOffset"])}toVec(){let e=this.context.outputTextureLayout,t=e.shape.length,n=e.strides,s=e.width,l=e.height,u=[];for(let p=0;p<t-1;++p)u.push(`
        c[${p}] = offset / ${n[p]};`),u.push(`
        offset -= c[${p}] * ${n[p]};`);u.push(`
        c[${t-1}] = offset;`);let d=`
      void toVec(vec2 texCoords, out int c[${t}]) {
        int offset = coordsToOffset(texCoords, ${s}, ${l});
        ${u.join("")}
      }
      void toVec(int offset, out int c[${t}]) {
        ${u.join("")}
      }
    `;return{toVec:new F(d,["coordinates.coordsToOffset"])}}valueFrom(){let e={};return this.context.programInfo.inputNames.forEach((t,n)=>{let s=this.context.inputTextureLayouts[n],l=(s.unpackedShape.length>0?s.unpackedShape:s.shape).length,u=`_${t}`;e[u]=new F(this.getValueFromSingle(t,l,s.width,s.height,!1),[`shapeUtils.indicesToOffset${u}`,"coordinates.offsetToCoords","fragcolor.getColorAsFloat"]),u=u+"_T",e[u]=new F(this.getValueFromSingle(t,l,s.width,s.height,!0),[`shapeUtils.indicesToOffset${u}`,"coordinates.offsetToCoords","fragcolor.getColorAsFloat"])}),e}getValueFromSingle(e,t,n,s,l){let u=`_${e}`;l&&(u=u+"_T");let d=se(this.context.glContext.version);return`
        float ${u}(int m[${t}]) {
          int offset = indicesToOffset${u}(m);
          vec2 coords = offsetToCoords(offset, ${n}, ${s});
          float value = getColorAsFloat(${d.texture2D}(${e}, coords));
          return value;
        }
        `}getPackedValueFrom(e,t,n,s,l){let u=`_${e}_Pack`;l&&(u=u+"_T");let d=se(this.context.glContext.version);return`
        vec4 ${u}(int m[${t}]) {
          int offset = indicesToOffset_${e}(m);
          vec2 coords = offsetToCoords(offset, ${n}, ${s});
          return ${d.texture2D}(${e}, coords);
        }
        `}}}),cb,Q1=I(()=>{"use strict";Bt(),cb=class wa extends Er{constructor(t){super(t)}getFunctions(){return{...this.encodeFloat32(),...this.decodeFloat32()}}getCustomTypes(){return{}}encodeFloat32(){return{encode:new F(`highp vec4 encode(highp float f) {
        return vec4(f, 0.0, 0.0, 0.0);
      }
        `)}}decodeFloat32(){return{decode:new F(`highp float decode(highp vec4 rgba) {
        return rgba.r;
      }
        `)}}encodeUint8(){let t=wa.isLittleEndian()?"rgba.rgba=rgba.abgr;":"";return{encode:new F(`
      highp vec4 encode(highp float f) {
        highp float F = abs(f);
        highp float Sign = step(0.0,-f);
        highp float Exponent = floor(log2(F));
        highp float Mantissa = (exp2(- Exponent) * F);
        Exponent = floor(log2(F) + 127.0) + floor(log2(Mantissa));
        highp vec4 rgba;
        rgba[0] = 128.0 * Sign  + floor(Exponent*exp2(-1.0));
        rgba[1] = 128.0 * mod(Exponent,2.0) + mod(floor(Mantissa*128.0),128.0);
        rgba[2] = floor(mod(floor(Mantissa*exp2(23.0 -8.0)),exp2(8.0)));
        rgba[3] = floor(exp2(23.0)*mod(Mantissa,exp2(-15.0)));
        ${t}
        rgba = rgba / 255.0; // values need to be normalized to [0,1]
        return rgba;
    }
        `)}}decodeUint8(){let t=wa.isLittleEndian()?"rgba.rgba=rgba.abgr;":"";return{decode:new F(`
        highp float decode(highp vec4 rgba) {
          rgba = rgba * 255.0; // values need to be de-normalized from [0,1] to [0,255]
          ${t}
          highp float Sign = 1.0 - step(128.0,rgba[0])*2.0;
          highp float Exponent = 2.0 * mod(rgba[0],128.0) + step(128.0,rgba[1]) - 127.0;
          highp float Mantissa = mod(rgba[1],128.0)*65536.0 + rgba[2]*256.0 +rgba[3] + float(0x800000);
          highp float Result =  Sign * exp2(Exponent) * (Mantissa * exp2(-23.0 ));
          return Result;
      }
        `)}}static isLittleEndian(){let t=new ArrayBuffer(4),n=new Uint32Array(t),s=new Uint8Array(t);if(n[0]=3735928559,s[0]===239)return!0;if(s[0]===222)return!1;throw new Error("unknown endianness")}}}),hb,Y1=I(()=>{"use strict";Bt(),$e(),hb=class extends Er{constructor(e){super(e)}getFunctions(){return{...this.setFragColor(),...this.getColorAsFloat()}}getCustomTypes(){return{}}setFragColor(){let e=se(this.context.glContext.version);return{setFragColor:new F(`
        void setFragColor(float value) {
            ${e.output} = encode(value);
        }
        `,["encoding.encode"])}}getColorAsFloat(){return{getColorAsFloat:new F(`
        float getColorAsFloat(vec4 color) {
            return decode(color);
        }
        `,["encoding.decode"])}}}}),fb,ex=I(()=>{"use strict";Bt(),fb=class Jr extends Er{constructor(t){super(t)}getFunctions(){return{...this.bcastIndex(),...this.bcastMatmulIndex(),...this.offsetToIndices(),...this.indicesToOffset(),...this.incrementIndices()}}getCustomTypes(){return{}}bcastIndex(){let t=this.context.outputTextureLayout.shape.length,n={};return this.context.programInfo.inputNames.forEach((s,l)=>{let u=this.context.inputTextureLayouts[l].unpackedShape;if(u.length<=t){let d=u.length,p=t-d,o=`bcastIndices_${s}`,r="";for(let a=0;a<d;++a)r+=`
          realIndices[${a}] = int( mod(float(bcastedIndices[${p+a}]), ${u[a]}.0) );
          `;let i=`
        void ${o} (int bcastedIndices[${t}], out int realIndices[${d}]) {
          ${r}
        }
        `;n[o]=new F(i)}}),n}bcastMatmulIndex(){let t=this.context.outputTextureLayout.shape.length,n={};return this.context.programInfo.inputNames.forEach((s,l)=>{let u=this.context.inputTextureLayouts[l].shape;if(!(u.length<2||u.length>t)){let d=u.length,p=t-d,o=`bcastMatmulIndices_${s}`,r="";for(let a=0;a<d-2;++a)r+=`
          realIndices[${a}] = int( mod(float(bcastedIndices[${p+a}]), ${u[a]}.0) );
          `;let i=`
        void ${o}(int bcastedIndices[${t}], out int realIndices[${d}]) {
          ${r}
          realIndices[${d-1}] = bcastedIndices[${t-1}];
          realIndices[${d-2}] = bcastedIndices[${t-2}];
        }
        `;n[o]=new F(i)}}),n}indicesToOffset(){let t={};return this.context.programInfo.inputNames.forEach((n,s)=>{let l=this.context.inputTextureLayouts[s].shape,u=this.context.inputTextureLayouts[s].strides,d=l.length,p=`indicesToOffset_${n}`;t[p]=new F(Jr.indexToOffsetSingle(p,d,u)),p=`indicesToOffset_${n}_T`,t[p]=new F(Jr.indexToOffsetSingle(p,d,u.slice().reverse()))}),t}static indexToOffsetSingle(t,n,s){let l="";for(let u=n-1;u>=0;--u)l+=`
        offset += indices[${u}] * ${s[u]};
        `;return`
      int ${t}(int indices[${n}]) {
        int offset = 0;
        ${l}
        return offset;
      }
      `}offsetToIndices(){let t={};return this.context.programInfo.inputNames.forEach((n,s)=>{let l=this.context.inputTextureLayouts[s].shape,u=this.context.inputTextureLayouts[s].strides,d=l.length,p=`offsetToIndices_${n}`;t[p]=new F(Jr.offsetToIndicesSingle(p,d,u)),p=`offsetToIndices_${n}_T`,t[p]=new F(Jr.offsetToIndicesSingle(p,d,u.slice().reverse()))}),t}static offsetToIndicesSingle(t,n,s){let l=[];for(let u=0;u<n-1;++u)l.push(`
      indices[${u}] = offset / ${s[u]};`),l.push(`
        offset -= indices[${u}] * ${s[u]};`);return l.push(`
      indices[${n-1}] = offset;`),`
      void ${t}(int offset, out int indices[${n}]) {
        ${l.join("")}
      }
      `}incrementIndices(){let t={};return this.context.programInfo.inputNames.forEach((n,s)=>{let l=this.context.inputTextureLayouts[s].shape,u=l.length,d=`incrementIndices_${n}`,p="";for(let r=0;r<u;++r)p+=`
        shape[${r}] = ${l[r]};`;let o=`
        void ${d}(int axis, out int indices[${u}]) {
          int shape[${u}];
          ${p};
          for(int i = ${u} -1 ; i >= 0; --i) {
            if(i > axis) continue;
            indices[i] += 1;
            if(indices[i] < shape[i]) {
              break;
            }
            indices[i] = 0;
          }
        }
        `;t[d]=new F(o)}),t}}}),gb,tx=I(()=>{"use strict";Bt(),gb=class extends Er{constructor(e){super(e)}getCustomTypes(){return{}}getFunctions(){return{...this.binaryVecFunctions(),...this.copyVec(),...this.setVecItem(),...this.getVecItem()}}binaryVecFunctions(){let e=this.context.outputTextureLayout.shape.length,t={add:"+=",sub:"-=",mul:"*=",div:"/="},n={};for(let s in t){let l=`${s}Vec`,u="";for(let p=0;p<e;++p)u+=`
          dest[${p}] ${t[s]} src[${p}];
          `;let d=`
        void ${l}(int src[${e}], out int dest[${e}]) {
          ${u}
        }
        `;n[l]=new F(d)}return n}copyVec(){let e=this.context.outputTextureLayout.shape.length,t="";for(let s=0;s<e;++s)t+=`
        dest[${s}] = src[${s}];
        `;let n=`
      void copyVec(int src[${e}], out int dest[${e}]) {
        ${t}
      }
      `;return{copyVec:new F(n)}}setVecItem(){let e=this.context.outputTextureLayout.shape.length,t=`
        if(index < 0)
            index =${e} + index;
        if (index == 0)
            m[0] = value;
        `;for(let s=1;s<e-1;++s)t+=`
        else if (index == ${s})
            m[${s}] = value;
            `;t+=`
        else
            m[${e-1}] = value;
        `;let n=`
      void setVecItem(out int m[${e}], int index, int value) {
        ${t}
      }
        `;return{setVecItem:new F(n)}}getVecItem(){let e=this.context.outputTextureLayout.shape.length,t=`
        if(index < 0)
            index = ${e} + index;
        if (index == 0)
            return m[0];
      `;for(let s=1;s<e-1;++s)t+=`
        else if (index == ${s})
            return m[${s}];
      `;t+=`
        else
            return m[${e-1}];
        `;let n=`
      int getVecItem(int m[${e}], int index) {
        ${t}
      }
    `;return{getVecItem:new F(n)}}}}),xa,rx=I(()=>{"use strict";J1(),Q1(),Y1(),ex(),tx(),xa={encoding:cb,fragcolor:hb,vec:gb,shapeUtils:fb,coordinates:pb}}),mb,nx=I(()=>{"use strict";Bt(),X1(),rx(),$e(),mb=class{constructor(e,t,n,s){this.libs={},this.glslLibRoutineDependencyGraph={},this.context=new tg(e,t,n,s),Object.keys(xa).forEach(u=>{let d=new xa[u](this.context);this.libs[u]=d});let l=this.glslLibRoutineDependencyGraph;for(let u in this.libs){let d=this.libs[u].getFunctions();for(let p in d){let o=u+"."+p,r;l[o]?(r=l[o],r.routineBody=d[p].routineBody):(r=new sa(o,d[p].routineBody),l[o]=r);let i=d[p].dependencies;if(i)for(let a=0;a<i.length;++a)if(l[i[a]])r.addDependency(l[i[a]]);else{let c=new sa(i[a]);l[i[a]]=c,r.addDependency(c)}}}}preprocess(){let e=this.context.programInfo,t=e.shaderSource;return this.context.programInfo.hasMain||(t=`${t}
      ${yw(this.context.glContext.version,this.context.outputTextureLayout.shape.length)}`),t=K1(t),`${bw(this.context.glContext.version)}
    ${this.getUniforms(e.inputNames,e.variables)}
    ${this.getImports(t)}
    ${t}`}getImports(e){let t=this.selectGlslLibRoutinesToBeIncluded(e);if(t.length===0)return"";let n="";for(let s=0;s<t.length;++s)if(t[s].routineBody)n+=t[s].routineBody+`
`;else throw new Error(`Missing body for the Glsl Library routine: ${t[s].name}`);return n}selectGlslLibRoutinesToBeIncluded(e){let t=[];return Object.keys(this.glslLibRoutineDependencyGraph).forEach(n=>{let s=n.split(".")[1];e.indexOf(s)!==-1&&t.push(this.glslLibRoutineDependencyGraph[n])}),rg.returnOrderedNodes(t)}getUniforms(e,t){let n=[];if(e)for(let s of e)n.push(`uniform sampler2D ${s};`);if(t)for(let s of t)n.push(`uniform ${s.type} ${s.name}${s.arrayLength?`[${s.arrayLength}]`:""};`);return n.join(`
`)}}}),bb,ix=I(()=>{"use strict";Ce(),ut(),nx(),$e(),bb=class{constructor(e,t,n){this.profiler=e,this.glContext=t,this.textureLayoutStrategy=n,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,n){this.profiler.event("op",`ProgramManager.run ${e.programInfo.name??"unknown kernel"}`,()=>{let s=this.glContext.gl,l=e.program;s.useProgram(l);try{this.bindOutput(n),this.attributesBound||this.bindAttributes(e.attribLocations),this.bindUniforms(e.uniformLocations,e.programInfo.variables??[],t)}catch(u){throw Ie.error("ProgramManager",e.programInfo.shaderSource),u}this.profiler.event("backend","GlContext.draw()",()=>{this.glContext.draw()})},this.glContext)}dispose(){this.vertexShader&&this.glContext.deleteShader(this.vertexShader),this.repo.forEach(e=>this.glContext.deleteProgram(e.program))}build(e,t,n){return this.profiler.event("backend","ProgramManager.build",()=>{let s=new mb(this.glContext,e,t,n),l=s.preprocess(),u=this.compile(l);return{programInfo:e,program:u,uniformLocations:this.getUniformLocations(u,s.context.programInfo.inputNames,s.context.programInfo.variables),attribLocations:this.getAttribLocations(u)}})}compile(e){if(!this.vertexShader){Ie.verbose("ProrgramManager","Compiling and caching Vertex shader for the first time");let s=mw(this.glContext.version);this.vertexShader=this.glContext.compileShader(s,this.glContext.gl.VERTEX_SHADER)}Y.debug&&Ie.verbose("ProrgramManager",`FragShader:
${e}
`);let t=this.glContext.compileShader(e,this.glContext.gl.FRAGMENT_SHADER),n=this.glContext.createProgram(this.vertexShader,t);return this.glContext.deleteShader(t),n}bindOutput(e){let t=e.width,n=e.height;Ie.verbose("ProrgramManager",`Binding output texture to Framebuffer: w/h=${t}/${n}, shape=${e.shape}, type=${e.tensor.type}`),this.glContext.attachFramebuffer(e.texture,t,n)}bindAttributes(e){let t=e.position,n=e.textureCoord;this.glContext.setVertexAttributes(t,n),this.attributesBound=!0}bindUniforms(e,t,n){let s=this.glContext.gl,l=0;for(let{name:u,type:d,location:p,arrayLength:o}of e){let r=t.find(i=>i.name===u)?.data;if(d!=="sampler2D"&&!r)throw new Error(`variable '${u}' does not have data defined in program info`);switch(d){case"sampler2D":this.bindTexture(n[l],p,l),l++;break;case"float":o?s.uniform1fv(p,r):s.uniform1f(p,r);break;case"int":o?s.uniform1iv(p,r):s.uniform1i(p,r);break;default:throw new Error(`Uniform not implemented: ${d}`)}}}bindTexture(e,t,n){this.glContext.bindTextureToUniform(e.texture,n,t)}getAttribLocations(e){return{position:this.getAttribLocation(e,"position"),textureCoord:this.getAttribLocation(e,"textureCoord")}}getUniformLocations(e,t,n){let s=[];if(t)for(let l of t)s.push({name:l,type:"sampler2D",location:this.getUniformLocation(e,l)});if(n)for(let l of n)s.push({...l,location:this.getUniformLocation(e,l.name)});return s}getUniformLocation(e,t){let n=this.glContext.gl.getUniformLocation(e,t);if(n===null)throw new Error(`Uniform ${t} not found.`);return n}getAttribLocation(e,t){return this.glContext.gl.getAttribLocation(e,t)}}}),yb,ox=I(()=>{"use strict";ut(),Fn(),yb=class{constructor(e,t,n,s){this.glContext=e,this.layoutStrategy=t,this.profiler=n,this.config=s,this.pendingRead=new Map,s.reuseTextures&&(this.inUseTextures=new Map,this.idleTextures=new Map,this.textureLookup=new Map)}createTextureFromLayout(e,t,n,s){let l=this.toEncoderType(e),u=this.glContext.getEncoder(l,t.channels||1,s);if(t.isPacked&&s===1)throw new Error("not implemented");let d=t.width,p=t.height,o,r;if(this.config.reuseTextures){o=`${d}x${p}_${u.format}_${u.internalFormat}_${u.textureType}`,r=this.inUseTextures.get(o),r||(r=[],this.inUseTextures.set(o,r));let a=this.idleTextures.get(o);if(a&&a.length>0){let c=a.pop();return r.push(c),s===1&&this.glContext.updateTexture(c,d,p,u,this.toTextureData(e,n)),c}}Ie.verbose("TextureManager",`Creating new texture of size ${t.width}x${t.height}`);let i=this.glContext.allocateTexture(d,p,u,this.toTextureData(e,n));return this.config.reuseTextures&&(r.push(i),this.textureLookup.set(i,o)),i}readTexture(e,t,n){return n||(n=1),this.profiler.event("backend","TextureManager.readTexture",()=>{let s=e.shape.reduce((u,d)=>u*d)*n,l=this.glContext.readTexture(e.texture,e.width,e.height,s,this.toEncoderType(t),n);return this.toTensorData(t,l)})}async readTextureAsync(e,t,n){let s=e.tensor.dataId;if(n||(n=1),this.pendingRead.has(s)){let l=this.pendingRead.get(s);return new Promise(u=>l?.push(u))}return this.profiler.event("backend","TextureManager.readTextureAsync",async()=>{this.pendingRead.set(s,[]);let l=e.shape.reduce((o,r)=>o*r)*n;await this.glContext.createAndWaitForFence();let u=this.glContext.readTexture(e.texture,e.width,e.height,l,this.toEncoderType(t),n),d=this.toTensorData(t,u),p=this.pendingRead.get(s);return this.pendingRead.delete(s),p?.forEach(o=>o(d)),d})}readUint8TextureAsFloat(e){return this.profiler.event("backend","TextureManager.readUint8TextureAsFloat",()=>{let t=e.shape.reduce((s,l)=>s*l),n=this.glContext.readTexture(e.texture,e.width,e.height,t*4,"byte",4);return new Float32Array(n.buffer,n.byteOffset,t)})}releaseTexture(e,t){let n;if(this.config.reuseTextures&&(n=this.textureLookup.get(e.texture),n)){t&&this.textureLookup.delete(n);let s=this.inUseTextures.get(n);if(s){let l=s.indexOf(e.texture);if(l!==-1){s.splice(l,1);let u=this.idleTextures.get(n);u||(u=[],this.idleTextures.set(n,u)),u.push(e.texture)}}}(!n||t)&&(Ie.verbose("TextureManager",`Deleting texture of size ${e.width}x${e.height}`),this.glContext.deleteTexture(e.texture))}toTensorData(e,t){switch(e){case"int16":return t instanceof Int16Array?t:Int16Array.from(t);case"int32":return t instanceof Int32Array?t:Int32Array.from(t);case"int8":return t instanceof Int8Array?t:Int8Array.from(t);case"uint16":return t instanceof Uint16Array?t:Uint16Array.from(t);case"uint32":return t instanceof Uint32Array?t:Uint32Array.from(t);case"uint8":case"bool":return t instanceof Uint8Array?t:Uint8Array.from(t);case"float32":return t instanceof Float32Array?t:Float32Array.from(t);case"float64":return t instanceof Float64Array?t:Float64Array.from(t);default:throw new Error(`TensorData type ${e} is not supported`)}}toTextureData(e,t){if(t)return t instanceof Float32Array?t:new Float32Array(t)}toEncoderType(e){return"float"}clearActiveTextures(){this.glContext.clearActiveTextures()}}}),_b,ax=I(()=>{"use strict";ut(),bv(),zw(),W1(),ix(),db(),ox(),_b=class{constructor(e,t){this.backend=e,this.context=t,this.layoutStrategy=new lb(e.glContext.maxTextureSize),this.programManager=new bb(this.context.profiler,e.glContext,this.layoutStrategy),this.textureManager=new yb(e.glContext,this.layoutStrategy,this.context.profiler,{reuseTextures:e.textureCacheMode==="full"}),this.packedTextureDataCache=new Map,this.unpackedTextureDataCache=new Map,this.pack=e.pack,this.pack2unpackMap=new Map,this.unpack2packMap=new Map}createInferenceHandler(){return new Qf(this)}onGraphInitialized(e){let t=e.getValues().filter(n=>n.from===-1&&n.tensor).map(n=>n.tensor.dataId);this.initializers=new Set(t)}isInitializer(e){return this.initializers?this.initializers.has(e):!1}addInitializer(e){this.initializers.add(e)}getTextureData(e,t){return t?this.packedTextureDataCache.get(e):this.unpackedTextureDataCache.get(e)}setTextureData(e,t,n=!1){Ie.verbose("WebGLSessionHandler","Storing Texture data in cache"),n?this.packedTextureDataCache.set(e,t):this.unpackedTextureDataCache.set(e,t)}dispose(){this.programManager.dispose(),this.textureManager.clearActiveTextures(),this.packedTextureDataCache.forEach(e=>this.textureManager.releaseTexture(e,!0)),this.packedTextureDataCache=new Map,this.unpackedTextureDataCache.forEach(e=>this.textureManager.releaseTexture(e,!0)),this.unpackedTextureDataCache=new Map}resolve(e,t,n){let s=gv(e,t,sb);return{impl:s.opImpl,context:s.opInit?s.opInit(e,n):e}}}});function sx(e){let t=0;for(;t<e.length&&e[t]();++t);return t-1}var $a,ux=I(()=>{"use strict";Ce(),Fn(),Fn(),yt(),$a=class{constructor(e,t){this.frameBufferBound=!1,this.itemsToPoll=[],this.gl=e,this.version=t,this.getExtensions(),this.vertexbuffer=this.createVertexbuffer(),this.framebuffer=this.createFramebuffer(),this.queryVitalParameters()}allocateTexture(e,t,n,s){let l=this.gl,u=l.createTexture();l.bindTexture(l.TEXTURE_2D,u),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.NEAREST),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MAG_FILTER,l.NEAREST),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE);let d=s?n.encode(s,e*t):null;return l.texImage2D(l.TEXTURE_2D,0,n.internalFormat,e,t,0,n.format,n.textureType,d),this.checkError(),u}updateTexture(e,t,n,s,l){let u=this.gl;u.bindTexture(u.TEXTURE_2D,e);let d=s.encode(l,t*n);u.texSubImage2D(u.TEXTURE_2D,0,0,0,t,n,s.format,s.textureType,d),this.checkError()}attachFramebuffer(e,t,n){let s=this.gl;s.bindTexture(s.TEXTURE_2D,e),s.bindFramebuffer(s.FRAMEBUFFER,this.framebuffer),s.framebufferTexture2D(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,e,0),this.checkError(),s.viewport(0,0,t,n),s.scissor(0,0,t,n)}readTexture(e,t,n,s,l,u){let d=this.gl;u||(u=1),this.frameBufferBound||this.attachFramebuffer(e,t,n);let p=this.getEncoder(l,u),o=p.allocate(t*n);return d.bindTexture(d.TEXTURE_2D,e),d.framebufferTexture2D(d.FRAMEBUFFER,d.COLOR_ATTACHMENT0,d.TEXTURE_2D,e,0),d.readPixels(0,0,t,n,d.RGBA,p.textureType,o),this.checkError(),p.decode(o,s)}isFramebufferReady(){return!0}getActiveTexture(){let e=this.gl;return`TEXTURE${e.getParameter(this.gl.ACTIVE_TEXTURE)-e.TEXTURE0}`}getTextureBinding(){return this.gl.getParameter(this.gl.TEXTURE_BINDING_2D)}getFramebufferBinding(){return this.gl.getParameter(this.gl.FRAMEBUFFER_BINDING)}setVertexAttributes(e,t){let n=this.gl;n.vertexAttribPointer(e,3,n.FLOAT,!1,20,0),n.enableVertexAttribArray(e),t!==-1&&(n.vertexAttribPointer(t,2,n.FLOAT,!1,20,12),n.enableVertexAttribArray(t)),this.checkError()}createProgram(e,t){let n=this.gl,s=n.createProgram();return n.attachShader(s,e),n.attachShader(s,t),n.linkProgram(s),s}compileShader(e,t){let n=this.gl,s=n.createShader(t);if(!s)throw new Error(`createShader() returned null with type ${t}`);if(n.shaderSource(s,e),n.compileShader(s),n.getShaderParameter(s,n.COMPILE_STATUS)===!1)throw new Error(`Failed to compile shader: ${n.getShaderInfoLog(s)}
Shader source:
${e}`);return s}deleteShader(e){this.gl.deleteShader(e)}bindTextureToUniform(e,t,n){let s=this.gl;s.activeTexture(s.TEXTURE0+t),this.checkError(),s.bindTexture(s.TEXTURE_2D,e),this.checkError(),s.uniform1i(n,t),this.checkError()}draw(){this.gl.drawArrays(this.gl.TRIANGLE_STRIP,0,4),this.checkError()}checkError(){if(Y.debug){let e=this.gl,t=e.getError(),n="";switch(t){case e.NO_ERROR:return;case e.INVALID_ENUM:n="INVALID_ENUM";break;case e.INVALID_VALUE:n="INVALID_VALUE";break;case e.INVALID_OPERATION:n="INVALID_OPERATION";break;case e.INVALID_FRAMEBUFFER_OPERATION:n="INVALID_FRAMEBUFFER_OPERATION";break;case e.OUT_OF_MEMORY:n="OUT_OF_MEMORY";break;case e.CONTEXT_LOST_WEBGL:n="CONTEXT_LOST_WEBGL";break;default:n=`Unknown WebGL Error: ${t.toString(16)}`}throw new Error(n)}}deleteTexture(e){this.gl.deleteTexture(e)}deleteProgram(e){this.gl.deleteProgram(e)}getEncoder(e,t,n=0){if(this.version===2)return new Xf(this.gl,t);switch(e){case"float":return n===1||this.isRenderFloat32Supported?new oa(this.gl,t):new oa(this.gl,t,this.textureHalfFloatExtension.HALF_FLOAT_OES);case"int":throw new Error("not implemented");case"byte":return new Zf(this.gl,t);default:throw new Error(`Invalid dataType: ${e}`)}}clearActiveTextures(){let e=this.gl;for(let t=0;t<this.maxTextureImageUnits;++t)e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,null)}dispose(){if(this.disposed)return;let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(this.framebuffer),e.bindBuffer(e.ARRAY_BUFFER,null),e.deleteBuffer(this.vertexbuffer),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,null),e.finish(),this.disposed=!0}createDefaultGeometry(){return new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0])}createVertexbuffer(){let e=this.gl,t=e.createBuffer();if(!t)throw new Error("createBuffer() returned null");let n=this.createDefaultGeometry();return e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,n,e.STATIC_DRAW),this.checkError(),t}createFramebuffer(){let e=this.gl.createFramebuffer();if(!e)throw new Error("createFramebuffer returned null");return e}queryVitalParameters(){let e=this.gl;if(this.isFloatTextureAttachableToFrameBuffer=this.checkFloatTextureAttachableToFrameBuffer(),this.isRenderFloat32Supported=this.checkRenderFloat32(),this.isFloat32DownloadSupported=this.checkFloat32Download(),this.version===1&&!this.textureHalfFloatExtension&&!this.isRenderFloat32Supported)throw new Error("both float32 and float16 TextureType are not supported");this.isBlendSupported=!this.isRenderFloat32Supported||this.checkFloat32Blend(),this.maxTextureSize=e.getParameter(e.MAX_TEXTURE_SIZE),this.maxTextureImageUnits=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),this.version}getExtensions(){this.version===2?(this.colorBufferFloatExtension=this.gl.getExtension("EXT_color_buffer_float"),this.disjointTimerQueryWebgl2Extension=this.gl.getExtension("EXT_disjoint_timer_query_webgl2")):(this.textureFloatExtension=this.gl.getExtension("OES_texture_float"),this.textureHalfFloatExtension=this.gl.getExtension("OES_texture_half_float"))}checkFloatTextureAttachableToFrameBuffer(){let e=this.gl,t=e.createTexture();e.bindTexture(e.TEXTURE_2D,t);let n=this.version===2?e.RGBA32F:e.RGBA;e.texImage2D(e.TEXTURE_2D,0,n,1,1,0,e.RGBA,e.FLOAT,null);let s=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,s),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0);let l=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteTexture(t),e.deleteFramebuffer(s),l}checkRenderFloat32(){if(this.version===2){if(!this.colorBufferFloatExtension)return!1}else if(!this.textureFloatExtension)return!1;return this.isFloatTextureAttachableToFrameBuffer}checkFloat32Download(){if(this.version===2){if(!this.colorBufferFloatExtension)return!1}else if(!this.textureFloatExtension||!this.gl.getExtension("WEBGL_color_buffer_float"))return!1;return this.isFloatTextureAttachableToFrameBuffer}checkFloat32Blend(){let e=this.gl,t,n,s,l,u;try{t=e.createTexture(),n=e.createFramebuffer(),e.bindTexture(e.TEXTURE_2D,t);let d=this.version===2?e.RGBA32F:e.RGBA;return e.texImage2D(e.TEXTURE_2D,0,d,1,1,0,e.RGBA,e.FLOAT,null),e.bindFramebuffer(e.FRAMEBUFFER,n),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0),e.enable(e.BLEND),s=e.createShader(e.VERTEX_SHADER),!s||(e.shaderSource(s,"void main(){}"),e.compileShader(s),l=e.createShader(e.FRAGMENT_SHADER),!l)||(e.shaderSource(l,"precision highp float;void main(){gl_FragColor=vec4(0.5);}"),e.compileShader(l),u=e.createProgram(),!u)?!1:(e.attachShader(u,s),e.attachShader(u,l),e.linkProgram(u),e.useProgram(u),e.drawArrays(e.POINTS,0,1),e.getError()===e.NO_ERROR)}finally{e.disable(e.BLEND),u&&e.deleteProgram(u),s&&e.deleteShader(s),l&&e.deleteShader(l),n&&(e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(n)),t&&(e.bindTexture(e.TEXTURE_2D,null),e.deleteTexture(t))}}beginTimer(){if(this.version===2&&this.disjointTimerQueryWebgl2Extension){let e=this.gl,t=this.disjointTimerQueryWebgl2Extension,n=e.createQuery();return e.beginQuery(t.TIME_ELAPSED_EXT,n),n}else throw new Error("WebGL1 profiling currently not supported.")}endTimer(){if(this.version===2&&this.disjointTimerQueryWebgl2Extension){let e=this.gl,t=this.disjointTimerQueryWebgl2Extension;e.endQuery(t.TIME_ELAPSED_EXT);return}else throw new Error("WebGL1 profiling currently not supported")}isTimerResultAvailable(e){let t=!1,n=!1;if(this.version===2&&this.disjointTimerQueryWebgl2Extension){let s=this.gl,l=this.disjointTimerQueryWebgl2Extension;t=s.getQueryParameter(e,s.QUERY_RESULT_AVAILABLE),n=s.getParameter(l.GPU_DISJOINT_EXT)}else throw new Error("WebGL1 profiling currently not supported");return t&&!n}getTimerResult(e){let t=0;if(this.version===2){let n=this.gl;t=n.getQueryParameter(e,n.QUERY_RESULT),n.deleteQuery(e)}else throw new Error("WebGL1 profiling currently not supported");return t/1e6}async waitForQueryAndGetTime(e){return await Ns(()=>this.isTimerResultAvailable(e)),this.getTimerResult(e)}async createAndWaitForFence(){let e=this.createFence(this.gl);return this.pollFence(e)}createFence(e){let t,n=e,s=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0);return e.flush(),s===null?t=()=>!0:t=()=>{let l=n.clientWaitSync(s,0,0);return l===n.ALREADY_SIGNALED||l===n.CONDITION_SATISFIED},{query:s,isFencePassed:t}}async pollFence(e){return new Promise(t=>{this.addItemToPoll(()=>e.isFencePassed(),()=>t())})}pollItems(){let e=sx(this.itemsToPoll.map(t=>t.isDoneFn));for(let t=0;t<=e;++t){let{resolveFn:n}=this.itemsToPoll[t];n()}this.itemsToPoll=this.itemsToPoll.slice(e+1)}async addItemToPoll(e,t){this.itemsToPoll.push({isDoneFn:e,resolveFn:t}),!(this.itemsToPoll.length>1)&&await Ns(()=>(this.pollItems(),this.itemsToPoll.length===0))}}});function vb(e){let t;if((!e||e==="webgl2")&&"webgl2"in rr?t=rr.webgl2:(!e||e==="webgl")&&"webgl"in rr&&(t=rr.webgl),!t)try{let s=dx();t=Bl(s,e)}catch{let s=lx();t=Bl(s,e)}e=e||t.version===1?"webgl":"webgl2";let n=t.gl;return rr[e]=t,n.isContextLost()?(delete rr[e],vb(e)):(n.disable(n.DEPTH_TEST),n.disable(n.STENCIL_TEST),n.disable(n.BLEND),n.disable(n.DITHER),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SAMPLE_COVERAGE),n.enable(n.SCISSOR_TEST),n.enable(n.CULL_FACE),n.cullFace(n.BACK),t)}function Bl(e,t){let n={alpha:!1,depth:!1,antialias:!1,stencil:!1,preserveDrawingBuffer:!1,premultipliedAlpha:!1,failIfMajorPerformanceCaveat:!1},s,l=n;if((!t||t==="webgl2")&&(s=e.getContext("webgl2",l),s))try{return new $a(s,2)}catch(u){Ie.warning("GlContextFactory",`failed to create WebGLContext using contextId 'webgl2'. Error: ${u}`)}if((!t||t==="webgl")&&(s=e.getContext("webgl",l)||e.getContext("experimental-webgl",l),s))try{return new $a(s,1)}catch(u){Ie.warning("GlContextFactory",`failed to create WebGLContext using contextId 'webgl' or 'experimental-webgl'. Error: ${u}`)}throw new Error("WebGL is not supported")}function lx(){if(typeof document>"u")throw new TypeError("failed to create canvas: document is not supported");let e=document.createElement("canvas");return e.width=1,e.height=1,e}function dx(){if(typeof OffscreenCanvas>"u")throw new TypeError("failed to create offscreen canvas: OffscreenCanvas is not supported");return new OffscreenCanvas(1,1)}var rr,px=I(()=>{"use strict";ut(),ux(),rr={}}),wb,cx=I(()=>{"use strict";Ce(),ut(),ax(),px(),wb=class{get contextId(){return Y.webgl.contextId}set contextId(e){Y.webgl.contextId=e}get matmulMaxBatchSize(){return Y.webgl.matmulMaxBatchSize}set matmulMaxBatchSize(e){Y.webgl.matmulMaxBatchSize=e}get textureCacheMode(){return Y.webgl.textureCacheMode}set textureCacheMode(e){Y.webgl.textureCacheMode=e}get pack(){return Y.webgl.pack}set pack(e){Y.webgl.pack=e}get async(){return Y.webgl.async}set async(e){Y.webgl.async=e}initialize(){try{return this.glContext=vb(this.contextId),typeof this.matmulMaxBatchSize!="number"&&(this.matmulMaxBatchSize=16),typeof this.textureCacheMode!="string"&&(this.textureCacheMode="full"),typeof this.pack!="boolean"&&(this.pack=!1),typeof this.async!="boolean"&&(this.async=!1),Ie.setWithEnv(Y),Y.webgl.context||Object.defineProperty(Y.webgl,"context",{value:this.glContext.gl}),Ie.verbose("WebGLBackend",`Created WebGLContext: ${typeof this.glContext} with matmulMaxBatchSize: ${this.matmulMaxBatchSize}; textureCacheMode: ${this.textureCacheMode}; pack: ${this.pack}; async: ${this.async}.`),!0}catch(e){return Ie.warning("WebGLBackend",`Unable to initialize WebGLBackend. ${e}`),!1}}createSessionHandler(e){return new _b(this,e)}dispose(){this.glContext.dispose()}}});async function xb(e){if(e){let t=typeof e=="string"?[e]:e;for(let n of t){let s=Ja.get(n);if(s)return s;let l=await hx(n);if(l)return l}}else return xb(["webgl"]);throw new Error("no available backend to use")}async function hx(e){let t=$b;if(typeof t[e]<"u"&&fx(t[e])){let n=t[e],s=n.initialize();if(typeof s=="object"&&"then"in s&&(s=await s),s)return Ja.set(e,n),n}}function fx(e){let t=e;return"initialize"in t&&typeof t.initialize=="function"&&"createSessionHandler"in t&&typeof t.createSessionHandler=="function"&&"dispose"in t&&typeof t.dispose=="function"}var Ja,$b,gx=I(()=>{"use strict";cx(),Ja=new Map,$b={webgl:new wb}}),jl,Tb,mx=I(()=>{"use strict";ut(),jl=class{constructor(e,t){this.op=e,this.node=t}},Tb=class{constructor(e,t,n){this.graph=e,this.profiler=n,this.initialize(t)}initialize(e){this.profiler.event("session","ExecutionPlan.initialize",()=>{let t=this.graph.getNodes();if(t.length!==e.length)throw new Error("The size of nodes and OPs do not match.");this._ops=e.map((n,s)=>new jl(n,t[s])),this.reset(),this._starter=[],this._ops.forEach((n,s)=>{let l=!0;for(let u of n.node.inputs)if(!this._values[u]&&this.graph.getInputIndices().indexOf(u)===-1){l=!1;break}l&&this._starter.push(s)})})}reset(){this._values=this.graph.getValues().map(e=>e.tensor)}async execute(e,t){return this.profiler.event("session","ExecutionPlan.execute",async()=>{this.reset();let n=e.createInferenceHandler(),s=this.graph.getInputIndices();if(t.length!==s.length)throw new Error(`number of input tensors don't match the number of inputs to the model: actual: ${t.length} expected: ${s.length}`);t.forEach((r,i)=>{let a=s[i];this._values[a]=r});let l=this._starter.slice(0),u=this.graph.getValues(),d=this.graph.getNodes(),p=0;for(;p<l.length;){let r=l[p++],i=this._ops[r],a=i.node.inputs.map(g=>this._values[g]);if(a.indexOf(void 0)!==-1)throw new Error(`unresolved input detected: op: ${i.node}`);let c=a;Ie.verbose("ExecPlan",`Running op:${i.node.name} (${c.map((g,b)=>`'${i.node.inputs[b]}': ${g.type}[${g.dims.join(",")}]`).join(", ")})`);let h=await this.profiler.event("node",i.node.name,async()=>i.op.impl(n,c,i.op.context));if(h.length!==i.node.outputs.length)throw new Error("the size of output does not match model definition.");h.forEach((g,b)=>{let y=i.node.outputs[b];if(this._values[y])throw new Error(`output [${y}] already has value: op:${i.node.name}`);this._values[y]=g});let f=new Set;h.forEach((g,b)=>{let y=i.node.outputs[b];for(let m of u[y].to){let v=d[m],w=!0;for(let x of v.inputs)if(!this._values[x]){w=!1;break}w&&f.add(m)}}),l.push(...f)}let o=[];for(let r=0;r<this.graph.getOutputIndices().length;r++){let i=this.graph.getOutputIndices()[r],a=this._values[i];if(a===void 0)throw new Error(`required output [${i}] does not have value`);i===0?await a.getData():a.data,o.push(a)}return Ie.verbose("ExecPlan","disposing of inferenceHandler"),n.dispose(),o})}}}),re,Ta,bx=I(()=>{"use strict";Yn(),re=Q(hn()),Sr(),fe(),Ta=class Qr{constructor(t){if(this._attributes=new Map,t!=null){for(let n of t)n instanceof re.onnx.AttributeProto?this._attributes.set(n.name,[Qr.getValue(n),Qr.getType(n)]):n instanceof Yo.Attribute&&this._attributes.set(n.name(),[Qr.getValue(n),Qr.getType(n)]);if(this._attributes.size<t.length)throw new Error("duplicated attribute names")}}set(t,n,s){this._attributes.set(t,[s,n])}delete(t){this._attributes.delete(t)}getFloat(t,n){return this.get(t,"float",n)}getInt(t,n){return this.get(t,"int",n)}getString(t,n){return this.get(t,"string",n)}getTensor(t,n){return this.get(t,"tensor",n)}getFloats(t,n){return this.get(t,"floats",n)}getInts(t,n){return this.get(t,"ints",n)}getStrings(t,n){return this.get(t,"strings",n)}getTensors(t,n){return this.get(t,"tensors",n)}get(t,n,s){let l=this._attributes.get(t);if(l===void 0){if(s!==void 0)return s;throw new Error(`required attribute not found: ${t}`)}if(l[1]!==n)throw new Error(`type mismatch: expected ${n} but got ${l[1]}`);return l[0]}static getType(t){let n=t instanceof re.onnx.AttributeProto?t.type:t.type();switch(n){case re.onnx.AttributeProto.AttributeType.FLOAT:return"float";case re.onnx.AttributeProto.AttributeType.INT:return"int";case re.onnx.AttributeProto.AttributeType.STRING:return"string";case re.onnx.AttributeProto.AttributeType.TENSOR:return"tensor";case re.onnx.AttributeProto.AttributeType.FLOATS:return"floats";case re.onnx.AttributeProto.AttributeType.INTS:return"ints";case re.onnx.AttributeProto.AttributeType.STRINGS:return"strings";case re.onnx.AttributeProto.AttributeType.TENSORS:return"tensors";default:throw new Error(`attribute type is not supported yet: ${re.onnx.AttributeProto.AttributeType[n]}`)}}static getValue(t){let n=t instanceof re.onnx.AttributeProto?t.type:t.type();if(n===re.onnx.AttributeProto.AttributeType.GRAPH||n===re.onnx.AttributeProto.AttributeType.GRAPHS)throw new Error("graph attribute is not supported yet");let s=this.getValueNoCheck(t);if(n===re.onnx.AttributeProto.AttributeType.INT&&pt.isLong(s))return pt.longToNumber(s);if(n===re.onnx.AttributeProto.AttributeType.INTS){let l=s,u=new Array(l.length);for(let d=0;d<l.length;d++){let p=l[d];u[d]=pt.longToNumber(p)}return u}if(n===re.onnx.AttributeProto.AttributeType.TENSOR)return t instanceof re.onnx.AttributeProto?Ue.fromProto(s):Ue.fromOrtTensor(s);if(n===re.onnx.AttributeProto.AttributeType.TENSORS){if(t instanceof re.onnx.AttributeProto)return s.map(l=>Ue.fromProto(l));if(t instanceof Yo.Attribute)return s.map(l=>Ue.fromOrtTensor(l))}return n===re.onnx.AttributeProto.AttributeType.STRING&&t instanceof re.onnx.AttributeProto?ea(s):n===re.onnx.AttributeProto.AttributeType.STRINGS&&t instanceof re.onnx.AttributeProto?s.map(ea):s}static getValueNoCheck(t){return t instanceof re.onnx.AttributeProto?this.getValueNoCheckFromOnnxFormat(t):this.getValueNoCheckFromOrtFormat(t)}static getValueNoCheckFromOnnxFormat(t){switch(t.type){case re.onnx.AttributeProto.AttributeType.FLOAT:return t.f;case re.onnx.AttributeProto.AttributeType.INT:return t.i;case re.onnx.AttributeProto.AttributeType.STRING:return t.s;case re.onnx.AttributeProto.AttributeType.TENSOR:return t.t;case re.onnx.AttributeProto.AttributeType.GRAPH:return t.g;case re.onnx.AttributeProto.AttributeType.FLOATS:return t.floats;case re.onnx.AttributeProto.AttributeType.INTS:return t.ints;case re.onnx.AttributeProto.AttributeType.STRINGS:return t.strings;case re.onnx.AttributeProto.AttributeType.TENSORS:return t.tensors;case re.onnx.AttributeProto.AttributeType.GRAPHS:return t.graphs;default:throw new Error(`unsupported attribute type: ${re.onnx.AttributeProto.AttributeType[t.type]}`)}}static getValueNoCheckFromOrtFormat(t){switch(t.type()){case ot.AttributeType.FLOAT:return t.f();case ot.AttributeType.INT:return t.i();case ot.AttributeType.STRING:return t.s();case ot.AttributeType.TENSOR:return t.t();case ot.AttributeType.GRAPH:return t.g();case ot.AttributeType.FLOATS:return t.floatsArray();case ot.AttributeType.INTS:{let n=[];for(let s=0;s<t.intsLength();s++)n.push(t.ints(s));return n}case ot.AttributeType.STRINGS:{let n=[];for(let s=0;s<t.stringsLength();s++)n.push(t.strings(s));return n}case ot.AttributeType.TENSORS:{let n=[];for(let s=0;s<t.tensorsLength();s++)n.push(t.tensors(s));return n}default:throw new Error(`unsupported attribute type: ${ot.AttributeType[t.type()]}`)}}}}),Ni,Ia,ft,Ci,Ml,yx=I(()=>{"use strict";bx(),Yn(),Ni=Q(hn()),Sr(),fe(),Ia={from:(e,t)=>new Ml(e,t)},ft=class{constructor(e){this._from=void 0,this._to=[],this.tensor=void 0,this.type=void 0,e&&(this.type=Le.tensorValueTypeFromProto(e.type.tensorType))}get from(){return this._from}get to(){return this._to}},Ci=class{constructor(e,t){e instanceof Ni.onnx.NodeProto?(this.name=e.name,this.opType=e.opType,this.attributes=new Ta(e.attribute)):e instanceof Cf.Node&&(this.name=t??e.name(),this.opType=e.opType(),this.attributes=new Ta(Le.tensorAttributesFromORTFormat(e))),this.inputs=[],this.outputs=[],this.executeNode=!0}},Ml=class{constructor(e,t){if(!e)throw new TypeError("graph is empty");this.buildGraph(e),this.transformGraph(t),this.checkIsAcyclic()}getInputIndices(){return this._allInputIndices}getInputNames(){return this._allInputNames}getOutputIndices(){return this._allOutputIndices}getOutputNames(){return this._allOutputNames}getValues(){return this._allData}getNodes(){return this._nodes}buildGraph(e){if(e instanceof Ni.onnx.GraphProto)this.buildGraphFromOnnxFormat(e);else if(e instanceof zf.Graph)this.buildGraphFromOrtFormat(e);else throw new TypeError("Graph type is not supported.")}buildGraphFromOnnxFormat(e){let t=new Map;this._allData=[],this._allInputIndices=[],this._allInputNames=[],this._allOutputIndices=[],this._allOutputNames=[],this._nodes=[];let n=new Map;if(!e.input)throw new Error("missing information in graph: input");let s=[];for(let l of e.input){if(t.has(l.name))throw new Error(`duplicated input name: ${l.name}`);let u=this._allData.push(new ft(l))-1;t.set(l.name,u),s.push(l.name)}if(!e.initializer)throw new Error("missing information in graph: initializer");for(let l of e.initializer){let u=t.get(l.name);if(u===void 0){let d=new ft;d.type={shape:{dims:Le.tensorDimsFromProto(l.dims)},tensorType:Le.tensorDataTypeFromProto(l.dataType)},u=this._allData.push(d)-1,t.set(l.name,u)}this._allData[u]._from=-1,this._allData[u].tensor=Ue.fromProto(l)}for(let l=0;l<this._allData.length;l++)this._allData[l].tensor||(this._allInputIndices.push(l),this._allInputNames.push(s[l]));if(!e.output)throw new Error("missing information in graph: output");for(let l of e.output){if(t.has(l.name))throw new Error(`duplicated output name: ${l.name}`);let u=this._allData.push(new ft(l))-1;t.set(l.name,u),this._allOutputIndices.push(u),this._allOutputNames.push(l.name)}if(!e.node)throw new Error("missing information in graph: node");for(let l of e.node){if(!l.name)for(let d=0;;d++){let p=`unnamed_${l.opType}_${d}`;if(!n.has(p)){l.name=p;break}}if(n.has(l.name))throw new Error(`duplicated node name: ${l.name}`);let u=this._nodes.push(new Ci(l))-1;n.set(l.name,u)}for(let l=0;l<this._nodes.length;l++){let u=this._nodes[l],d=e.node[l];if(!d.output)throw new Error(`missing output for node: ${d.name}`);for(let p of d.output){let o=t.get(p);if(typeof o>"u"&&(o=this._allData.push(new ft)-1,t.set(p,o)),u.outputs.push(o),this._allData[o]._from!==void 0)throw new Error(`multiple nodes output to one data value: ${o}`);if(this._allData[o]._from=l,d.opType==="Constant"){if(!d.attribute||d.attribute.length!==1||!d.attribute[0].t)throw new Error("missing attributes or missing tensor value in attributes for this Constant operator");if(!d.output||d.output.length!==1)throw new Error("missing output or incorrect number of outputs for this Constant operator");u.outputs.pop(),u.executeNode=!1,this._allData[o]._from=-1,this._allData[o].tensor=Ue.fromProto(d.attribute[0].t)}}}for(let l=0;l<this._nodes.length;l++){let u=this._nodes[l],d=e.node[l];if(!d.input)throw new Error(`missing input for node: ${d.name}`);for(let p of d.input){let o=t.get(p);if(typeof o>"u"){if(p===""&&(d.input.length===3||d.input.length===4)&&d.opType==="Resize")continue;throw new Error(`unrecognized input '${p}' for node: ${d.name}`)}u.inputs.push(o),this._allData[o]._to.push(l)}}return!0}buildGraphFromOrtFormat(e){let t=new Map;this._allData=[],this._allInputIndices=[],this._allInputNames=[],this._allOutputIndices=[],this._allOutputNames=[],this._nodes=[];let n=new Map,s=[];for(let l=0;l<e.inputsLength();l++){let u=e.inputs(l);if(t.has(u))throw new Error(`duplicated input name: ${u}`);for(let d=0;d<e.nodeArgsLength();d++)if(e.nodeArgs(d)?.name()===u){let p=new ft;if(e.nodeArgs(d)?.type()?.valueType()!==Bf.TypeInfoValue.tensor_type)throw new Error("Unexpected value type for the nodeArg.");let o=e.nodeArgs(d).type().value(new Rf.TensorTypeAndShape),r=Le.tensorDataTypeFromProto(o.elemType()),i=o.shape(),a=[];for(let h=0;h<i.dimLength();h++)a.push(pt.longToNumber(i.dim(h).value().dimValue()));p.type={shape:{dims:a},tensorType:r};let c=this._allData.push(p)-1;t.set(u,c),s.push(u)}}for(let l=0;l<e.initializersLength();l++){let u=e.initializers(l),d=t.get(u.name());if(d===void 0){let p=new ft,o=Le.tensorDimsFromORTFormat(u),r=Le.tensorDataTypeFromProto(u.dataType());p.type={shape:{dims:o},tensorType:r},d=this._allData.push(p)-1,t.set(u.name(),d)}this._allData[d]._from=-1,this._allData[d].tensor=Ue.fromOrtTensor(u)}for(let l=0;l<this._allData.length;l++)this._allData[l].tensor||(this._allInputIndices.push(l),this._allInputNames.push(s[l]));for(let l=0;l<e.outputsLength();l++){let u=e.outputs(l);if(t.has(u))throw new Error(`duplicated output name: ${u}`);let d=this._allData.push(new ft)-1;t.set(u,d),this._allOutputIndices.push(d),this._allOutputNames.push(u)}if(!e.nodes)throw new Error("missing information in graph: node");for(let l=0;l<e.nodesLength();l++){let u=e.nodes(l),d=u.name();if(!d)for(let o=0;d=`unnamed_${u.opType()}_${o}`,!!n.has(d);o++);if(n.has(d))throw new Error(`duplicated node name: ${d}`);let p=this._nodes.push(new Ci(u,d))-1;n.set(d,p)}for(let l=0;l<this._nodes.length;l++){let u=this._nodes[l],d=e.nodes(l);if(d==null)throw new Error(`No node exists at index ${l}`);if(d?.outputsLength()===0)throw new Error(`missing output for node: ${d.name}`);for(let p=0;p<d?.outputsLength();p++){let o=d?.outputs(p),r=t.get(o);if(typeof r>"u"&&(r=this._allData.push(new ft)-1,t.set(o,r)),u.outputs.push(r),this._allData[r]._from!==void 0)throw new Error(`multiple nodes output to one data value: ${r}`);if(this._allData[r]._from=l,d.opType()==="Constant"){if(d.attributesLength()!==1||!d.attributes(0).t())throw new Error("missing attributes or missing tensor value in attributes for this Constant operator");if(d.outputsLength()!==1)throw new Error("missing output or incorrect number of outputs for this Constant operator");u.outputs.pop(),u.executeNode=!1,this._allData[r]._from=-1,this._allData[r].tensor=Ue.fromOrtTensor(d.attributes(0).t())}}}for(let l=0;l<this._nodes.length;l++){let u=this._nodes[l],d=e.nodes(l);if(d.inputsLength()===0)throw new Error(`missing input for node: ${d.name}`);for(let p=0;p<d.inputsLength();p++){let o=d.inputs(p),r=t.get(o);if(typeof r>"u")throw new Error(`unrecognized input '${o}' for node: ${d.name()}`);u.inputs.push(r),this._allData[r]._to.push(l)}}}checkIsAcyclic(){let e=new Set;this._allInputIndices.forEach(s=>{this._allData[s]._to.forEach(l=>{e.add(l)})});let t=Array.from(e),n=new Array(this._nodes.length).fill("white");for(;t.length>0;){let s=t.pop();n[s]==="gray"?n[s]="black":(t.push(s),n[s]="gray",this._nodes[s].outputs.forEach(l=>{let u=this._allData[l];if(typeof u.tensor<"u")throw new Error("node outputs should not be initialized");if(u._from!==s)throw new Error("from property of the Value object doesn't match index of Node being processed");u._to.forEach(d=>{if(n[d]==="gray")throw new Error("model graph is cyclic");n[d]==="white"&&t.push(d)})}))}}transformGraph(e){this.removeAllIdentityNodes(),this.removeAllDropoutNodes(),this.fuseConvActivationNodes(),e&&e.transformGraph(this),this.finalizeGraph()}finalizeGraph(){let e=0,t=new Array(this._nodes.length,0),n=0;for(let s=0;s<this._nodes.length;s++)t[s]=n,this._nodes[s].executeNode?(n!==s&&(this._nodes[n]=this._nodes[s]),n++):this._nodes[s].outputs.forEach(l=>{this._allData[l]._from=-2});this._nodes.splice(n,this._nodes.length-n);for(let s=0;s<this._allData.length;s++){let l=this._allData[s];l._from!==void 0&&l._from!==-1&&l._from!==-2&&(l._from=t[l._from]);for(let u=0;u<l._to.length;u++)if(l._to[u]>=0)l._to[u]=t[l._to[u]];else throw new Error("Trying to update a removed node")}e=0;for(let s=0;s<this._allData.length;s++){if(this._allData[s].from===-2&&this._allOutputIndices.indexOf(s+e)===-1){e++,this._allData.splice(s,1),s--;continue}if(e>0){let l=-1;this._allData[s].from!==void 0&&this._allData[s].from!==-1?(l=this._nodes[this._allData[s].from].outputs.indexOf(s+e),l!==-1&&(this._nodes[this._allData[s].from].outputs[l]=s)):(l=this._allInputIndices.indexOf(s+e),l!==-1&&(this._allInputIndices[l]=s)),this._allData[s].to.forEach(u=>{l=this._nodes[u].inputs.indexOf(s+e),l!==-1&&(this._nodes[u].inputs[l]=s)}),this._allData[s].to.length===0&&(l=this._allOutputIndices.indexOf(s+e),l!==-1&&(this._allOutputIndices[l]=s))}}}deleteNode(e){let t=this._nodes[e];if(t.outputs.length>1){for(let d=1;d<t.outputs.length;d++)if(this._allData[t.outputs[d]].to.length>0)throw new Error("Node deletion with more than one output connected to other nodes is not supported. ")}t.executeNode=!1;let n=t.inputs[0],s=t.outputs[0],l=this._allData[s].to;for(let d=0;d<t.inputs.length;d++){let p=this._allData[t.inputs[d]].to.indexOf(e);if(p===-1)throw new Error("The Value object doesn't have the current Node in it's 'to' property ");this._allData[t.inputs[d]].to.splice(p,1)}this._allData[s]._to=[];let u=this._allOutputIndices.indexOf(s);if(u!==-1&&(this._allOutputIndices[u]=n),l&&l.length>0)for(let d of l){let p=this._nodes[d].inputs.indexOf(s);if(p===-1)throw new Error("The Node object doesn't have the output Value in it's 'inputs' property ");this._nodes[d].inputs[p]=n,this._allData[n].to.push(d)}}removeAllDropoutNodes(){let e=0;for(let t of this._nodes){if(t.opType==="Dropout"){if(t.inputs.length!==1)throw new Error("Dropout nodes should only contain one input. ");if(t.outputs.length!==1&&t.outputs.length!==2)throw new Error("Dropout nodes should contain either 1 or 2 output(s)");if(t.outputs.length===2&&this._allData[t.outputs[1]]._to.length!==0)throw new Error("Dropout nodes's second output should not be referenced by other nodes");this.deleteNode(e)}e++}}removeAllIdentityNodes(){let e=0;for(let t of this._nodes)t.opType==="Identity"&&this.deleteNode(e),e++}isActivation(e){switch(e.opType){case"Relu":case"Sigmoid":case"Clip":return!0;default:return!1}}fuseConvActivationNodes(){for(let e of this._nodes)if(e.opType==="Conv"){let t=this._allData[e.outputs[0]]._to;if(t.length===1&&this.isActivation(this._nodes[t[0]])){let n=this._nodes[t[0]];if(n.opType==="Clip")if(n.inputs.length===1)try{e.attributes.set("activation_params","floats",[n.attributes.getFloat("min"),n.attributes.getFloat("max")])}catch{e.attributes.set("activation_params","floats",[un,ln])}else if(n.inputs.length>=3&&this._allData[n.inputs[1]].tensor!==void 0&&this._allData[n.inputs[2]].tensor!==void 0)e.attributes.set("activation_params","floats",[this._allData[n.inputs[1]].tensor.floatData[0],this._allData[n.inputs[2]].tensor.floatData[0]]);else continue;e.attributes.set("activation","string",n.opType),this.deleteNode(t[0])}}}}}),Fl,Ll,Ib,_x=I(()=>{"use strict";Fl=Q(he()),yx(),Yn(),Ll=Q(hn()),fe(),Ib=class{constructor(){}load(e,t,n){let s;if(!n)try{this.loadFromOnnxFormat(e,t);return}catch(l){if(n!==void 0)throw l;s=l}try{this.loadFromOrtFormat(e,t)}catch(l){throw n!==void 0?l:new Error(`Failed to load model as ONNX format: ${s}
as ORT format: ${l}`)}}loadFromOnnxFormat(e,t){let n=Ll.onnx.ModelProto.decode(e);if(pt.longToNumber(n.irVersion)<3)throw new Error("only support ONNX model with IR_VERSION>=3");this._opsets=n.opsetImport.map(s=>({domain:s.domain,version:pt.longToNumber(s.version)})),this._graph=Ia.from(n.graph,t)}loadFromOrtFormat(e,t){let n=new Fl.ByteBuffer(e),s=Nf.InferenceSession.getRootAsInferenceSession(n).model();if(pt.longToNumber(s.irVersion())<3)throw new Error("only support ONNX model with IR_VERSION>=3");this._opsets=[];for(let l=0;l<s.opsetImportLength();l++){let u=s.opsetImport(l);this._opsets.push({domain:u?.domain(),version:pt.longToNumber(u.version())})}this._graph=Ia.from(s.graph(),t)}get graph(){return this._graph}get opsets(){return this._opsets}}}),Sb,vx=I(()=>{"use strict";gx(),mx(),ut(),_x(),Sb=class{constructor(e={}){this._initialized=!1,this.backendHint=e.backendHint,this.profiler=Kh.create(e.profiler),this.context={profiler:this.profiler,graphInputTypes:[],graphInputDims:[]}}get inputNames(){return this._model.graph.getInputNames()}get outputNames(){return this._model.graph.getOutputNames()}startProfiling(){this.profiler.start()}endProfiling(){this.profiler.stop()}async loadModel(e,t,n){await this.profiler.event("session","Session.loadModel",async()=>{let s=await xb(this.backendHint);if(this.sessionHandler=s.createSessionHandler(this.context),this._model=new Ib,typeof e=="string"){let l=e.endsWith(".ort");{let u=await(await fetch(e)).arrayBuffer();this.initialize(new Uint8Array(u),l)}}else if(ArrayBuffer.isView(e))this.initialize(e);else{let l=new Uint8Array(e,t||0,n||e.byteLength);this.initialize(l)}})}initialize(e,t){if(this._initialized)throw new Error("already initialized");this.profiler.event("session","Session.initialize",()=>{let n=this.sessionHandler.transformGraph?this.sessionHandler:void 0;this._model.load(e,n,t),this.sessionHandler.onGraphInitialized&&this.sessionHandler.onGraphInitialized(this._model.graph),this.initializeOps(this._model.graph),this._executionPlan=new Tb(this._model.graph,this._ops,this.profiler)}),this._initialized=!0}async run(e){if(!this._initialized)throw new Error("session not initialized yet");return this.profiler.event("session","Session.run",async()=>{let t=this.normalizeAndValidateInputs(e),n=await this._executionPlan.execute(this.sessionHandler,t);return this.createOutput(n)})}normalizeAndValidateInputs(e){let t=this._model.graph.getInputNames();if(Array.isArray(e)){if(e.length!==t.length)throw new Error(`incorrect input array length: expected ${t.length} but got ${e.length}`)}else{if(e.size!==t.length)throw new Error(`incorrect input map size: expected ${t.length} but got ${e.size}`);let n=new Array(e.size),s=0;for(let l=0;l<t.length;++l){let u=e.get(t[l]);if(!u)throw new Error(`missing input tensor for: '${name}'`);n[s++]=u}e=n}if(!this.context.graphInputTypes||this.context.graphInputTypes.length===0||!this.context.graphInputDims||this.context.graphInputDims.length===0){let n=this._model.graph.getInputIndices(),s=this._model.graph.getValues(),l=new Array(n.length);for(let u=0;u<n.length;++u){let d=s[n[u]];l[u]=d.type.shape.dims,this.context.graphInputTypes.push(d.type.tensorType),this.context.graphInputDims.push(e[u].dims)}this.validateInputTensorDims(l,e,!0)}else this.validateInputTensorDims(this.context.graphInputDims,e,!1);return this.validateInputTensorTypes(this.context.graphInputTypes,e),e}validateInputTensorTypes(e,t){for(let n=0;n<t.length;n++){let s=e[n],l=t[n].type;if(s!==l)throw new Error(`input tensor[${n}] check failed: expected type '${s}' but got ${l}`)}}validateInputTensorDims(e,t,n){for(let s=0;s<t.length;s++){let l=e[s],u=t[s].dims;if(!this.compareTensorDims(l,u,n))throw new Error(`input tensor[${s}] check failed: expected shape '[${l.join(",")}]' but got [${u.join(",")}]`)}}compareTensorDims(e,t,n){if(e.length!==t.length)return!1;for(let s=0;s<e.length;++s)if(e[s]!==t[s]&&(!n||e[s]!==0))return!1;return!0}createOutput(e){let t=this._model.graph.getOutputNames();if(e.length!==t.length)throw new Error("expected number of outputs do not match number of generated outputs");let n=new Map;for(let s=0;s<t.length;++s)n.set(t[s],e[s]);return n}initializeOps(e){let t=e.getNodes();this._ops=new Array(t.length);for(let n=0;n<t.length;n++)this._ops[n]=this.sessionHandler.resolve(t[n],this._model.opsets,e)}}}),Ob,wx=I(()=>{"use strict";Ce(),Sr(),Ob=class{constructor(e){this.session=e,this.inputNames=this.session.inputNames,this.outputNames=this.session.outputNames}get inputMetadata(){throw new Error("Getting model metadata is not supported in webgl backend.")}get outputMetadata(){throw new Error("Getting model metadata is not supported in webgl backend.")}async dispose(){}async run(e,t,n){let s=new Map;for(let d in e)if(Object.hasOwnProperty.call(e,d)){let p=e[d];s.set(d,new Ue(p.dims,p.type,void 0,void 0,p.data))}let l=await this.session.run(s),u={};return l.forEach((d,p)=>{u[p]=new Je(d.type,d.data,d.dims)}),u}startProfiling(){this.session.startProfiling()}endProfiling(){this.session.endProfiling()}}}),Eb={};Ir(Eb,{onnxjsBackend:()=>Pb});var Vl,Pb,xx=I(()=>{"use strict";vx(),wx(),Vl=class{async init(){}async createInferenceSessionHandler(e,t){let n=new Sb(t);return typeof e=="string"?await n.loadModel(e):await n.loadModel(e),new Ob(n)}},Pb=new Vl}),Qa=I(()=>{"use strict"}),Ab={};Ir(Ab,{default:()=>kb});var Ri,Bi,kb,$x=I(()=>{"use strict";R0(),hr(),es(),Ri="ort-wasm-proxy-worker",Bi=globalThis.self?.name===Ri,Bi&&(self.onmessage=e=>{let{type:t,in:n}=e.data;try{switch(t){case"init-wasm":ts(n.wasm).then(()=>{ys(n).then(()=>{postMessage({type:t})},s=>{postMessage({type:t,err:s})})},s=>{postMessage({type:t,err:s})});break;case"init-ep":{let{epName:s,env:l}=n;_s(l,s).then(()=>{postMessage({type:t})},u=>{postMessage({type:t,err:u})});break}case"copy-from":{let{buffer:s}=n,l=Kn(s);postMessage({type:t,out:l});break}case"create":{let{model:s,options:l}=n;vs(s,l).then(u=>{postMessage({type:t,out:u})},u=>{postMessage({type:t,err:u})});break}case"release":ws(n),postMessage({type:t});break;case"run":{let{sessionId:s,inputIndices:l,inputs:u,outputIndices:d,options:p}=n;xs(s,l,u,d,new Array(d.length).fill(null),p).then(o=>{o.some(r=>r[3]!=="cpu")?postMessage({type:t,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:t,out:o},Ts([...u,...o]))},o=>{postMessage({type:t,err:o})});break}case"end-profiling":$s(n),postMessage({type:t});break;default:}}catch(s){postMessage({type:t,err:s})}}),kb=Bi?null:e=>new Worker(e??Fe,{type:"module",name:Ri})}),ji,Ul,ql,Fe,Ya,xn,Gl,Hl,Mi,Wl,Fi,Db,Li,zb,es=I(()=>{"use strict";Qa(),ji=typeof location>"u"?void 0:location.origin,Ul=import.meta.url>"file:"&&import.meta.url<"file;",ql=()=>{if(Ul){let e=URL;return new URL(new e("ort.all.min.mjs",import.meta.url).href,ji).href}return import.meta.url},Fe=ql(),Ya=()=>{if(Fe&&!Fe.startsWith("blob:"))return Fe.substring(0,Fe.lastIndexOf("/")+1)},xn=(e,t)=>{try{let n=t??Fe;return(n?new URL(e,n):new URL(e)).origin===ji}catch{return!1}},Gl=(e,t)=>{let n=t??Fe;try{return(n?new URL(e,n):new URL(e)).href}catch{return}},Hl=(e,t)=>`${t??"./"}${e}`,Mi=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},Wl=async e=>(await import(e)).default,Fi=($x(),cn(Ab)).default,Db=async()=>{if(!Fe)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(xn(Fe))return[void 0,Fi()];let e=await Mi(Fe);return[e,Fi(e)]},Li=void 0,zb=async(e,t,n,s)=>{let l=Li&&!(e||t);if(l)if(Fe)l=xn(Fe)||s&&!n;else if(s&&!n)l=!0;else throw new Error("cannot determine the script source URL.");if(l)return[void 0,Li];{let u="ort-wasm-simd-threaded.jsep.mjs",d=e??Gl(u,t),p=n&&d&&!xn(d,t),o=p?await Mi(d):d??Hl(u,t);return[p?o:void 0,await Wl(o)]}}}),Vi,$n,Br,Ui,Kl,Xl,Zl,ts,ye,hr=I(()=>{"use strict";es(),$n=!1,Br=!1,Ui=!1,Kl=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},Xl=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},Zl=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},ts=async e=>{if($n)return Promise.resolve();if(Br)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(Ui)throw new Error("previous call to 'initializeWebAssembly()' failed.");Br=!0;let t=e.initTimeout,n=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!Zl())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!Xl())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let s=Kl();n>1&&!s&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+n+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=n=1);let l=e.wasmPaths,u=typeof l=="string"?l:void 0,d=l?.mjs,p=d?.href??d,o=l?.wasm,r=o?.href??o,i=e.wasmBinary,[a,c]=await zb(p,u,n>1,!!i||!!r),h=!1,f=[];if(t>0&&f.push(new Promise(g=>{setTimeout(()=>{h=!0,g()},t)})),f.push(new Promise((g,b)=>{let y={numThreads:n};if(i)y.wasmBinary=i,y.locateFile=m=>m;else if(r||u)y.locateFile=m=>r??u+m;else if(p&&p.indexOf("blob:")!==0)y.locateFile=m=>new URL(m,p).href;else if(a){let m=Ya();m&&(y.locateFile=v=>m+v)}c(y).then(m=>{Br=!1,$n=!0,Vi=m,g(),a&&URL.revokeObjectURL(a)},m=>{Br=!1,Ui=!0,b(m)})})),await Promise.race(f),h)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},ye=()=>{if($n&&Vi)return Vi;throw new Error("WebAssembly is not initialized yet.")}}),at,Vn,ce,rs=I(()=>{"use strict";hr(),at=(e,t)=>{let n=ye(),s=n.lengthBytesUTF8(e)+1,l=n._malloc(s);return n.stringToUTF8(e,l,s),t.push(l),l},Vn=(e,t,n,s)=>{if(typeof e=="object"&&e!==null){if(n.has(e))throw new Error("Circular reference in options");n.add(e)}Object.entries(e).forEach(([l,u])=>{let d=t?t+l:l;if(typeof u=="object")Vn(u,d+".",n,s);else if(typeof u=="string"||typeof u=="number")s(d,u.toString());else if(typeof u=="boolean")s(d,u?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof u}`)})},ce=e=>{let t=ye(),n=t.stackSave();try{let s=t.PTR_SIZE,l=t.stackAlloc(2*s);t._OrtGetLastError(l,l+s);let u=Number(t.getValue(l,s===4?"i32":"i64")),d=t.getValue(l+s,"*"),p=d?t.UTF8ToString(d):"";throw new Error(`${e} ERROR_CODE: ${u}, ERROR_MESSAGE: ${p}`)}finally{t.stackRestore(n)}}}),Nb,Tx=I(()=>{"use strict";hr(),rs(),Nb=e=>{let t=ye(),n=0,s=[],l=e||{};try{if(e?.logSeverityLevel===void 0)l.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log severity level is not valid: ${e.logSeverityLevel}`);if(e?.logVerbosityLevel===void 0)l.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);e?.terminate===void 0&&(l.terminate=!1);let u=0;return e?.tag!==void 0&&(u=at(e.tag,s)),n=t._OrtCreateRunOptions(l.logSeverityLevel,l.logVerbosityLevel,!!l.terminate,u),n===0&&ce("Can't create run options."),e?.extra!==void 0&&Vn(e.extra,"",new WeakSet,(d,p)=>{let o=at(d,s),r=at(p,s);t._OrtAddRunConfigEntry(n,o,r)!==0&&ce(`Can't set a run config entry: ${d} - ${p}.`)}),[n,s]}catch(u){throw n!==0&&t._OrtReleaseRunOptions(n),s.forEach(d=>t._free(d)),u}}}),Jl,Ql,Yl,Lt,ed,Cb,Ix=I(()=>{"use strict";hr(),rs(),Jl=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"layout":return 3;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},Ql=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},Yl=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(n=>(typeof n=="string"?n:n.name)==="webgpu")&&(e.enableMemPattern=!1)},Lt=(e,t,n,s)=>{let l=at(t,s),u=at(n,s);ye()._OrtAddSessionConfigEntry(e,l,u)!==0&&ce(`Can't set a session config entry: ${t} - ${n}.`)},ed=async(e,t,n)=>{let s=t.executionProviders;for(let l of s){let u=typeof l=="string"?l:l.name,d=[];switch(u){case"webnn":if(u="WEBNN",Lt(e,"session.disable_quant_qdq","1",n),Lt(e,"session.disable_qdq_constant_folding","1",n),typeof l!="string"){let a=l?.deviceType;a&&Lt(e,"deviceType",a,n)}break;case"webgpu":if(u="JS",typeof l!="string"){let a=l;if(a?.preferredLayout){if(a.preferredLayout!=="NCHW"&&a.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${a.preferredLayout}`);Lt(e,"preferredLayout",a.preferredLayout,n)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${u}`)}let p=at(u,n),o=d.length,r=0,i=0;if(o>0){r=ye()._malloc(o*ye().PTR_SIZE),n.push(r),i=ye()._malloc(o*ye().PTR_SIZE),n.push(i);for(let a=0;a<o;a++)ye().setValue(r+a*ye().PTR_SIZE,d[a][0],"*"),ye().setValue(i+a*ye().PTR_SIZE,d[a][1],"*")}await ye()._OrtAppendExecutionProvider(e,p,r,i,o)!==0&&ce(`Can't append execution provider: ${u}.`)}},Cb=async e=>{let t=ye(),n=0,s=[],l=e||{};Yl(l);try{let u=Jl(l.graphOptimizationLevel??"all"),d=Ql(l.executionMode??"sequential"),p=typeof l.logId=="string"?at(l.logId,s):0,o=l.logSeverityLevel??2;if(!Number.isInteger(o)||o<0||o>4)throw new Error(`log severity level is not valid: ${o}`);let r=l.logVerbosityLevel??0;if(!Number.isInteger(r)||r<0||r>4)throw new Error(`log verbosity level is not valid: ${r}`);let i=typeof l.optimizedModelFilePath=="string"?at(l.optimizedModelFilePath,s):0;if(n=t._OrtCreateSessionOptions(u,!!l.enableCpuMemArena,!!l.enableMemPattern,d,!!l.enableProfiling,0,p,o,r,i),n===0&&ce("Can't create session options."),l.executionProviders&&await ed(n,l,s),l.enableGraphCapture!==void 0){if(typeof l.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${l.enableGraphCapture}`);Lt(n,"enableGraphCapture",l.enableGraphCapture.toString(),s)}if(l.freeDimensionOverrides)for(let[a,c]of Object.entries(l.freeDimensionOverrides)){if(typeof a!="string")throw new Error(`free dimension override name must be a string: ${a}`);if(typeof c!="number"||!Number.isInteger(c)||c<0)throw new Error(`free dimension override value must be a non-negative integer: ${c}`);let h=at(a,s);t._OrtAddFreeDimensionOverride(n,h,c)!==0&&ce(`Can't set a free dimension override: ${a} - ${c}.`)}return l.extra!==void 0&&Vn(l.extra,"",new WeakSet,(a,c)=>{Lt(n,a,c,s)}),[n,s]}catch(u){throw n!==0&&t._OrtReleaseSessionOptions(n)!==0&&ce("Can't release session options."),s.forEach(d=>t._free(d)),u}}}),ar,bt,sr,ri,Un,ns,is,Sa,K=I(()=>{"use strict";ar=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},bt=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},sr=(e,t)=>{let n=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],s=typeof t=="number"?t:t.reduce((l,u)=>l*u,1);return n>0?Math.ceil(s*n):void 0},ri=e=>{switch(e){case"float16":return typeof Float16Array<"u"?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},Un=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},ns=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",is=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Sa=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),os,Rb=I(()=>{"use strict";Qa(),os=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let n=t.headers.get("Content-Length"),s=n?parseInt(n,10):0;if(s<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let l=t.body.getReader(),u;try{u=new ArrayBuffer(s)}catch(p){if(p instanceof RangeError){let o=Math.ceil(s/65536);u=new WebAssembly.Memory({initial:o,maximum:o}).buffer}else throw p}let d=0;for(;;){let{done:p,value:o}=await l.read();if(p)break;let r=o.byteLength;new Uint8Array(u,d,r).set(o),d+=r}return new Uint8Array(u,0,s)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),td,rd,nd,id,as,od,ie,_t=I(()=>{"use strict";K(),td=["V","I","W","E","F"],rd=(e,t)=>{console.log(`[${td[e]},${new Date().toISOString()}]${t}`)},as=(e,t)=>{nd=e,id=t},od=(e,t)=>{let n=Un(e),s=Un(nd);n>=s&&rd(n,typeof t=="function"?t():t)},ie=(...e)=>{id&&od(...e)}}),ad,$r,E,qn,Bb,jb,Mb,Z=I(()=>{"use strict";ad=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},$r=class{static calcShape(e,t,n=!1){let s=e.length,l=t.length;if(s===0)return t;if(l===0)return e;let u=Math.max(e.length,t.length),d=new Array(u);if(n){if(s<2||l<2)return;let p=ad.calcMatMulShape([e[s-2],e[s-1]],[t[l-2],t[l-1]]);if(p===void 0)return;[d[u-2],d[u-1]]=p}for(let p=n?3:1;p<=u;p++){let o=s-p<0?1:e[s-p],r=l-p<0?1:t[l-p];if(o!==r&&o>1&&r>1)return;let i=Math.max(o,r);if(o&&r)d[u-p]=Math.max(o,r);else{if(i>1)return;d[u-p]=0}}return d}static isValidBroadcast(e,t){let n=e.length,s=t.length;if(n>s)return!1;for(let l=1;l<=n;l++)if(e[n-l]!==1&&e[n-l]!==t[s-l])return!1;return!0}},E=class Bn{static size(t){return Bn.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,n=4){let s=t.length;if(s===0)return[];let l=new Array(s),u=s-1;for(;u>=0;){if(t[u]%n===0){l[u]=t[u]/n;break}if(n%t[u]!==0)throw new Error("cannot convert shape");l[u]=1,n/=t[u],u--}for(u--;u>=0;u--)l[u]=t[u];return l}static sizeFromDimension(t,n){if(n<0||n>t.length)throw new Error(`invalid dimension of ${n} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return Bn.getSizeFromDimensionRange(t,n,t.length)}static sizeToDimension(t,n){if(n<0||n>t.length)throw new Error(`invalid dimension of ${n} for sizeToDimension as Tensor has ${t.length} dimensions.`);return Bn.getSizeFromDimensionRange(t,0,n)}static getSizeFromDimensionRange(t,n,s){let l=1;for(let u=n;u<s;u++){if(t[u]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");l*=Number(t[u])}return l}static computeStrides(t){let n=t.length;if(n===0)return[];if(n===1)return[1];let s=new Array(n);s[n-1]=1,s[n-2]=t[n-1];for(let l=n-3;l>=0;--l)s[l]=s[l+1]*t[l+1];return s}static normalizeAxis(t,n){if(t<-n&&t>=n)throw new Error("unsupported axis for this operation.");return t<0?t+n:t}static normalizeAxes(t,n){return t.map(s=>this.normalizeAxis(s,n??t.length))}static sortBasedOnPerm(t,n){return n?n.map(s=>t[s]):t.slice().reverse()}static padShape(t,n){let s=t.length;return t.map((l,u)=>l+n[u]+n[u+s])}static areEqual(t,n){return t.length!==n.length?!1:t.every((s,l)=>s===n[l])}},qn=class kt{static adjustPoolAttributes(t,n,s,l,u,d){if(!t&&s.length!==n.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let p=0;p<n.length-2;p++)p>=s.length?s.push(n[p+2]):s[p]=n[p+2];for(let p=0;p<s.length;p++)if(p<l.length){if(l[p]<0)throw new Error("strides should be greater than or equal to 1")}else l.push(1);for(let p=0;p<s.length;p++)if(p<u.length){if(u[p]<0)throw new Error("dilations should be greater than or equal to 1")}else u.push(1);for(let p=0;p<s.length*2;p++)if(p<d.length){if(d[p]<0)throw new Error("pad should be greater than or equal to 1")}else d.push(0);for(let p=0;p<s.length;p++){if(s[p]<=0)throw new Error("kernel shapes need to be greater than 0");if(d[p]>=s[p]||d[p+s.length]>=s[p])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,n,s,l,u,d,p){if(p){if(u.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(n.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(l.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let o=0;o<t.length-2;o++)kt.adjustPadAndReturnShape(t[o+(d?1:2)],n[o],s[o],l[o],u,o,o+t.length-2,p)}}static computePoolOutputShape(t,n,s,l,u,d,p,o=0){if(n.length<=0)throw new Error("input shape must be of size greater than 0");let r=[n[0],n[1]];return kt.computeShapeHelper(t,n,r,s,l,u,d,p,o),r}static computeConvOutputShape(t,n,s,l,u,d,p){if(t.length<=0||n.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let o=[t[0],n[0]];return kt.computeShapeHelper(!1,t,o,s,l,u,d,p),o}static computeShapeHelper(t,n,s,l,u,d,p,o,r=0){if(t)for(let i=0;i<n.length-2;i++)s.push(1);else for(let i=0;i<n.length-2;i++)s.push(kt.adjustPadAndReturnShape(n[i+2],l[i],u[i],d[i],p,i,i+n.length-2,o,r))}static computeOutputSize(t,n,s,l,u){let d=Math.floor(t/n)+1;return u===1&&(d=Math.ceil(t/n)+1,(d-1)*n>=s+l&&(d-=1)),d}static adjustPadAndReturnShape(t,n,s,l,u,d,p,o,r=0){let i=s*(l-1)+1;if(o&&o!=="NOTSET")switch(o){case"VALID":return u[d]=0,u[p]=0,kt.computeOutputSize(t-i,n,t,0,r);case"SAME_LOWER":case"SAME_UPPER":if(s!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let a=(Math.floor((t+n-1)/n)-1)*n+l-t;return u[d]=Math.floor(o==="SAME_LOWER"?(a+1)/2:a/2),u[p]=a-u[d],kt.computeOutputSize(t+u[d]+u[p]-i,n,t,u[d],r)}default:throw new Error("Unsupported AutoPad type")}else return kt.computeOutputSize(t+u[d]+u[p]-i,n,t,u[d],r)}},Bb=class{static getShapeOfGemmResult(e,t,n,s,l){if(e.length!==2||n.length!==2)throw new Error("shape need to be of size 2");let u,d,p;t?(u=e[1],d=e[0]):(u=e[0],d=e[1]);let o=-1;if(s?(p=n[0],o=1):(p=n[1],o=0),n[o]!==d)throw new Error("dimension mismatch");if(u<=0||p<=0||d<=0)throw new Error("invalid shape specified");if(l&&!$r.isValidBroadcast(l,[u,p]))throw new Error("gemm: invalid bias shape for broadcast");return[u,p,d]}},jb=-34028234663852886e22,Mb=34028234663852886e22}),ss,Fb=I(()=>{"use strict";K(),ss=(e,t)=>new(ri(t))(e)}),qi,sd,Gi,ud,Hi,ld,Wi,Ki,Xi,dd,Lb,Sx=I(()=>{"use strict";K(),_t(),qi=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),sd=(e,t)=>{if(t==="int32")return e;let n=qi.get(t);if(!n)throw new Error(`WebNN backend does not support data type: ${t}`);let s=n/8;if(e.byteLength%s!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${s}.`);let l=e.byteLength/s,u=new(ri(t))(e.buffer,e.byteOffset,l);switch(t){case"int64":case"uint64":{let d=new Int32Array(l);for(let p=0;p<l;p++){let o=u[p];if(o>2147483647n||o<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");d[p]=Number(o)}return new Uint8Array(d.buffer)}case"int8":case"uint8":case"uint32":{if(t==="uint32"&&u.some(p=>p>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let d=Int32Array.from(u,Number);return new Uint8Array(d.buffer)}default:throw new Error(`Unsupported data conversion from ${t} to 'int32'`)}},Gi=(e,t)=>{if(t==="int32")return e;if(e.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let n=e.byteLength/4,s=new Int32Array(e.buffer,e.byteOffset,n);switch(t){case"int64":{let l=BigInt64Array.from(s,BigInt);return new Uint8Array(l.buffer)}case"uint64":{if(s.some(u=>u<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let l=BigUint64Array.from(s,BigInt);return new Uint8Array(l.buffer)}case"int8":{if(s.some(u=>u<-128||u>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let l=Int8Array.from(s,Number);return new Uint8Array(l.buffer)}case"uint8":{if(s.some(l=>l<0||l>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(s,Number)}case"uint32":{if(s.some(u=>u<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let l=Uint32Array.from(s,Number);return new Uint8Array(l.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${t}`)}},ud=1,Hi=()=>ud++,ld=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),Wi=(e,t)=>{let n=qi.get(e);if(!n)throw new Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((s,l)=>s*l)*n/8):0},Ki=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:n,tensor:s,dataType:l,shape:u,fallbackDataType:d}=e;this.sessionId=t,this.mlContext=n,this.mlTensor=s,this.dataType=l,this.tensorShape=u,this.fallbackDataType=d}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return Wi(this.dataType,this.tensorShape)}destroy(){ie("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),n=Gi(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(n);return}else return new Uint8Array(n).buffer}else return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,n){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===n.length&&this.tensorShape.every((s,l)=>s===n[l])}setIsDataConverted(e){this.isDataConverted=e}},Xi=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,n,s){let l=this.tensorManager.getMLContext(e),u=this.tensorManager.getMLOpSupportLimits(e),d;if(!u?.input.dataTypes.includes(t)){if(d=ld.get(t),!d||!u?.input.dataTypes.includes(d))throw new Error(`WebNN backend does not support data type: ${t}`);ie("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${d}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(l,t,n))return this.wrapper.tensor;if(s){if(this.wrapper.byteLength!==Wi(t,n))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let p=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,n,p,!0,!0,d),s&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")t=sd(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}else ie("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){if(this.activeUpload){let t=this.wrapper?.isDataConverted?Gi(this.activeUpload,this.wrapper?.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(t):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(t);return}else return t.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},dd=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}getMLOpSupportLimits(e){return this.backend.getMLOpSupportLimits(e)}reserveTensorId(){let e=Hi();return this.tensorTrackersById.set(e,new Xi(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,n,s,l){ie("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${n}, shape: ${s}, copyOld: ${l}}`);let u=this.tensorTrackersById.get(t);if(!u)throw new Error("Tensor not found.");return u.ensureTensor(e,n,s,l)}upload(e,t){let n=this.tensorTrackersById.get(e);if(!n)throw new Error("Tensor not found.");n.upload(t)}async download(e,t){ie("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t?.byteLength}}`);let n=this.tensorTrackersById.get(e);if(!n)throw new Error("Tensor not found.");return n.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,n,s){let l=this.getMLContext(e),u=Hi(),d=new Ki({sessionId:e,context:l,tensor:t,dataType:n,shape:s});return this.tensorTrackersById.set(u,new Xi(this,d)),this.externalTensors.add(d),u}async getCachedTensor(e,t,n,s,l,u,d){let p=this.getMLContext(e);for(let[r,i]of this.freeTensors.entries())if(i.canReuseTensor(p,t,n)){ie("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, ${d?`fallbackDataType: ${d},`:""} shape: ${n}`);let a=this.freeTensors.splice(r,1)[0];return a.sessionId=e,a}ie("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${d?`fallbackDataType: ${d},`:""} shape: ${n}}`);let o=await p.createTensor({dataType:d??t,shape:n,dimensions:n,usage:s,writable:l,readable:u});return new Ki({sessionId:e,context:p,tensor:o,dataType:t,shape:n,fallbackDataType:d})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},Lb=(...e)=>new dd(...e)}),jr,pd,Vb,Ox=I(()=>{"use strict";K(),hr(),Fb(),Sx(),_t(),jr=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),pd=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let n=Object.keys(e).sort(),s=Object.keys(t).sort();return n.length===s.length&&n.every((l,u)=>l===s[u]&&e[l]===t[l])},Vb=class{constructor(e){this.tensorManager=Lb(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,this.mlOpSupportLimitsBySessionId=new Map,as(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){ie("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){ie("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let n of t)ie("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${n}}`),this.tensorManager.releaseTensorId(n);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let n=this.mlContextCache.findIndex(s=>s.gpuDevice===e);if(n!==-1)return this.mlContextCache[n].mlContext;{let s=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:s}),s}}else if(e===void 0){let n=this.mlContextCache.findIndex(s=>s.options===void 0&&s.gpuDevice===void 0);if(n!==-1)return this.mlContextCache[n].mlContext;{let s=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:s}),s}}let t=this.mlContextCache.findIndex(n=>pd(n.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let n=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:n}),n}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let n=this.sessionIdsByMLContext.get(t);n||(n=new Set,this.sessionIdsByMLContext.set(t,n)),n.add(e),this.mlOpSupportLimitsBySessionId.has(e)||this.mlOpSupportLimitsBySessionId.set(e,t.opSupportLimits()),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e),this.mlOpSupportLimitsBySessionId.delete(e);let n=this.sessionIdsByMLContext.get(t);if(n.delete(e),n.size===0){this.sessionIdsByMLContext.delete(t);let s=this.mlContextCache.findIndex(l=>l.mlContext===t);s!==-1&&this.mlContextCache.splice(s,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}getMLOpSupportLimits(e){return this.mlOpSupportLimitsBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){ie("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,n,s,l){let u=jr.get(n);if(!u)throw new Error(`Unsupported ONNX data type: ${n}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,u,s,l)}async createTemporaryTensor(e,t,n){ie("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${n}}`);let s=jr.get(t);if(!s)throw new Error(`Unsupported ONNX data type: ${t}`);let l=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,l,s,n,!1);let u=this.temporarySessionTensorIds.get(e);return u?u.push(l):this.temporarySessionTensorIds.set(e,[l]),l}uploadTensor(e,t){if(!ye().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");ie("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let n=await this.tensorManager.download(e);return ss(n,t)}}registerMLTensor(e,t,n,s){let l=jr.get(n);if(!l)throw new Error(`Unsupported ONNX data type: ${n}`);let u=this.tensorManager.registerTensor(e,t,l,s);return ie("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${l}, dimensions: ${s}} -> {tensorId: ${u}}`),u}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let n=this.sessionGraphInputs.get(e);return n?n.includes(t):!1}isGraphOutput(e,t){let n=this.sessionGraphOutputs.get(e);return n?n.includes(t):!1}isGraphInputOutputTypeSupported(e,t,n=!0){let s=jr.get(ar(t)),l=this.mlOpSupportLimitsBySessionId.get(e);return typeof s>"u"?!1:n?!!l?.input.dataTypes.includes(s):!!l?.output.dataTypes.includes(s)}flush(){}}}),us=I(()=>{"use strict"}),Zi,Tn,In,cd,hd,Ji,Oa,fd,Ub,Ex=I(()=>{"use strict";_t(),us(),Zi=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),Tn=[],In=e=>Math.ceil(Number(e)/16)*16,cd=e=>{for(let t=0;t<Tn.length;t++){let n=Tn[t];if(e<=n)return n}return Math.ceil(e/16)*16},hd=1,Ji=()=>hd++,Oa=async(e,t,n,s)=>{let l=In(n),u=e.device.createBuffer({size:l,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let d=e.getCommandEncoder();e.endComputePass(),d.copyBufferToBuffer(t,0,u,0,l),e.flush(),await u.mapAsync(GPUMapMode.READ);let p=u.getMappedRange();if(s){let o=s();return o.set(new Uint8Array(p,0,n)),o}else return new Uint8Array(p.slice(0,n))}finally{u.destroy()}},fd=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of Zi)Tn.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[]);this.sessionCount=0}upload(e,t){let n=t.buffer,s=t.byteOffset,l=t.byteLength,u=In(l),d=this.storageCache.get(e);if(!d)throw new Error("gpu data for uploading does not exist");if(Number(d.originalSize)!==l)throw new Error(`inconsistent data size. gpu data size=${d.originalSize}, data size=${l}`);if(u===l&&s%4===0)this.backend.device.queue.writeBuffer(d.gpuData.buffer,0,n,s,l);else{let p=new Uint8Array(u);p.set(t),this.backend.device.queue.writeBuffer(d.gpuData.buffer,0,p,0,u)}ie("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let n=this.storageCache.get(e);if(!n)throw new Error("source gpu data for memcpy does not exist");let s=this.storageCache.get(t);if(!s)throw new Error("destination gpu data for memcpy does not exist");if(n.originalSize!==s.originalSize)throw new Error("inconsistent source and destination gpu data size");let l=In(n.originalSize),u=this.backend.getCommandEncoder();this.backend.endComputePass(),u.copyBufferToBuffer(n.gpuData.buffer,0,s.gpuData.buffer,0,l)}registerExternalBuffer(e,t,n){let s;if(n){if(s=n[0],e===n[1])return ie("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${s}, buffer is the same, skip.`),s;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else s=Ji();return this.storageCache.set(s,{gpuData:{id:s,type:0,buffer:e},originalSize:t}),ie("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${s}, registered.`),s}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),ie("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let n=cd(e),s,l=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,u=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(l||u){let p=(l?this.freeBuffers:this.freeUniformBuffers).get(n);p?p.length>0?s=p.pop():s=this.backend.device.createBuffer({size:n,usage:t}):s=this.backend.device.createBuffer({size:n,usage:t})}else s=this.backend.device.createBuffer({size:n,usage:t});let d={id:Ji(),type:0,buffer:s};return this.storageCache.set(d.id,{gpuData:d,originalSize:Number(e)}),ie("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${d.id}`),d}get(e){return this.storageCache.get(e)?.gpuData}release(e){let t=typeof e=="bigint"?Number(e):e,n=this.storageCache.get(t);if(!n){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return ie("verbose",()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${n.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(n.gpuData.buffer),n.originalSize}async download(e,t){let n=this.storageCache.get(Number(e));if(!n)throw new Error("data does not exist");await Oa(this.backend,n.gpuData.buffer,n.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=Zi.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let n=this.freeBuffers.get(e.size)||[];t===void 0||n.length>=t?e.destroy():n.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let n=this.freeUniformBuffers.get(e.size)||[];t===void 0||n.length>=t?e.destroy():n.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(n=>{n.destroy()}),this.capturedPendingBuffers.delete(e)),this.sessionCount-=1,this.sessionCount===0&&(ie("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(n=>{n.gpuData.buffer.destroy()}),this.storageCache=new Map)}},Ub=(...e)=>new fd(...e)}),gd,ue,xe=I(()=>{"use strict";gd=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},ue=e=>new gd(e)}),Tr,Sn,Pe,Ee,W,we,Ea,wr,Rt,q,Mr,A,V,qb,ls,md,Gb,J=I(()=>{"use strict";K(),Z(),Tr=64,Sn=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},Pe=(e,t=1)=>{let n=Sn(e,t);return typeof n=="string"?n:n[0]},Ee=(e,t=1)=>{let n=Sn(e,t);return typeof n=="string"?n:n[1]},W=(...e)=>{let t=[];return e.forEach(n=>{n.length!==0&&t.push({type:12,data:n},{type:12,data:E.computeStrides(n)})}),t},we=e=>e%4===0?4:e%2===0?2:1,Ea=(e="f32",t,n="0")=>!t||t===1?`${e}(${n})`:`vec${t}<${e}>(${n})`,wr=(e,t,n)=>e==="f32"?n:t===1?`f32(${n})`:`vec${t}<f32>(${n})`,Rt=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,q=(e,t,n,s)=>e.startsWith("uniforms.")&&n>4?typeof t=="string"?s==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:s==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:n>1?`${e}[${t}]`:e,Mr=(e,t,n,s,l)=>{let u=typeof n=="number",d=u?n:n.length,p=[...new Array(d).keys()],o=d<2?"u32":d<=4?`vec${d}<u32>`:`array<u32, ${d}>`,r=Sn(t,l),i=typeof r=="string"?r:r[1],a=typeof r=="string"?r:r[0],c={indices:o,value:i,storage:a,tensor:t},h=k=>typeof k=="string"?k:`${k}u`,f={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},g=u?"uniforms.":"",b=`${g}${e}_shape`,y=`${g}${e}_strides`,m="";for(let k=0;k<d-1;k++)m+=`
    let dim${k} = current / ${q(y,k,d)};
    let rest${k} = current % ${q(y,k,d)};
    indices[${k}] = dim${k};
    current = rest${k};
    `;m+=`indices[${d-1}] = current;`;let v=d<2?"":`
  fn o2i_${e}(offset: u32) -> ${c.indices} {
    var indices: ${c.indices};
    var current = offset;
    ${m}
    return indices;
  }`,w=k=>(f.offsetToIndices=!0,d<2?k:`o2i_${e}(${k})`),x=[];if(d>=2)for(let k=d-1;k>=0;k--)x.push(`${q(y,k,d)} * (indices[${k}])`);let $=d<2?"":`
  fn i2o_${e}(indices: ${c.indices}) -> u32 {
    return ${x.join("+")};
  }`,T=k=>(f.indicesToOffset=!0,d<2?k:`i2o_${e}(${k})`),P=(...k)=>d===0?"0u":`${c.indices}(${k.map(h).join(",")})`,D=(k,U)=>d<2?`${k}`:`${q(k,U,d)}`,R=(k,U,B)=>d<2?`${k}=${B};`:`${q(k,U,d)}=${B};`,X={},j=(k,U)=>{f.broadcastedIndicesToOffset=!0;let B=`${U.name}broadcastedIndicesTo${e}Offset`;if(B in X)return`${B}(${k})`;let C=[];for(let ge=d-1;ge>=0;ge--){let de=U.indicesGet("outputIndices",ge+U.rank-d);C.push(`${D(y,ge)} * (${de} % ${D(b,ge)})`)}return X[B]=`fn ${B}(outputIndices: ${U.type.indices}) -> u32 {
             return ${C.length>0?C.join("+"):"0u"};
           }`,`${B}(${k})`},S=(k,U)=>(()=>{if(c.storage===c.value)return`${e}[${k}]=${U};`;if(c.storage==="vec2<u32>"&&c.value==="i32")return`${e}[${k}]=vec2<u32>(u32(${U}), select(0u, 0xFFFFFFFFu, ${U} < 0));`;if(c.storage==="vec2<u32>"&&c.value==="u32")return`${e}[${k}]=vec2<u32>(u32(${U}), 0u);`;if(c.storage==="u32"&&c.value==="vec4<bool>")return`${e}[${k}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${U}));`;throw new Error(`not supported combination of storage type ${c.storage} and value type ${c.value} yet`)})(),ne=k=>(()=>{if(c.storage===c.value)return`${e}[${k}]`;if(c.storage==="vec2<u32>"&&c.value==="i32")return`i32(${e}[${k}].x)`;if(c.storage==="vec2<u32>"&&c.value==="u32")return`u32(${e}[${k}].x)`;if(c.storage==="u32"&&c.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${k}] & 0xFFu), bool(${e}[${k}] & 0xFF00u), bool(${e}[${k}] & 0xFF0000u), bool(${e}[${k}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${c.storage} and value type ${c.value} yet`)})(),_=d<2?"":`
  fn get_${e}ByIndices(indices: ${c.indices}) -> ${i} {
    return ${ne(`i2o_${e}(indices)`)};
  }`,O=d<2?"":(()=>{let k=p.map(B=>`d${B}: u32`).join(", "),U=p.map(B=>`d${B}`).join(", ");return`
  fn get_${e}(${k}) -> ${i} {
    return get_${e}ByIndices(${P(U)});
  }`})(),N=(...k)=>{if(k.length!==d)throw new Error(`indices length must be ${d}`);let U=k.map(h).join(",");return d===0?ne("0u"):d===1?ne(U[0]):(f.get=!0,f.getByIndices=!0,f.indicesToOffset=!0,`get_${e}(${U})`)},L=k=>d<2?ne(k):(f.getByIndices=!0,f.indicesToOffset=!0,`get_${e}ByIndices(${k})`),M=d<2?"":`
  fn set_${e}ByIndices(indices: ${c.indices}, value: ${i}) {
    ${S(`i2o_${e}(indices)`,"value")}
  }`,G=d<2?"":(()=>{let k=p.map(B=>`d${B}: u32`).join(", "),U=p.map(B=>`d${B}`).join(", ");return`
  fn set_${e}(${k}, value: ${i}) {
    set_${e}ByIndices(${P(U)}, value);
  }`})();return{impl:()=>{let k=[],U=!1;return f.offsetToIndices&&(k.push(v),U=!0),f.indicesToOffset&&(k.push($),U=!0),f.broadcastedIndicesToOffset&&(Object.values(X).forEach(B=>k.push(B)),U=!0),f.set&&(k.push(G),U=!0),f.setByIndices&&(k.push(M),U=!0),f.get&&(k.push(O),U=!0),f.getByIndices&&(k.push(_),U=!0),!u&&U&&k.unshift(`const ${b} = ${c.indices}(${n.join(",")});`,`const ${y} = ${c.indices}(${E.computeStrides(n).join(",")});`),k.join(`
`)},type:c,offsetToIndices:w,indicesToOffset:T,broadcastedIndicesToOffset:j,indices:P,indicesGet:D,indicesSet:R,set:(...k)=>{if(k.length!==d+1)throw new Error(`indices length must be ${d}`);let U=k[d];if(typeof U!="string")throw new Error("value must be string");let B=k.slice(0,d).map(h).join(",");return d===0?S("0u",U):d===1?S(B[0],U):(f.set=!0,f.setByIndices=!0,f.indicesToOffset=!0,`set_${e}(${B}, ${U})`)},setByOffset:S,setByIndices:(k,U)=>d<2?S(k,U):(f.setByIndices=!0,f.indicesToOffset=!0,`set_${e}ByIndices(${k}, ${U});`),get:N,getByOffset:ne,getByIndices:L,usage:s,name:e,strides:y,shape:b,rank:d}},A=(e,t,n,s=1)=>Mr(e,t,n,"input",s),V=(e,t,n,s=1)=>Mr(e,t,n,"output",s),qb=(e,t,n)=>Mr(e,t,n,"atomicOutput",1),ls=(e,t,n,s=1)=>Mr(e,t,n,"internal",s),md=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=Tr){let t=typeof e=="number"?e:e[0],n=typeof e=="number"?1:e[1],s=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||n>this.limits.maxComputeWorkgroupSizeY||s>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${n}, ${s}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*n*s>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${n}, ${s}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let l=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,u=l?`@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>`:`@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`,d=l?`let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;`:`let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${t*n*s}u + local_idx;`;return`@compute @workgroup_size(${t}, ${n}, ${s})
  fn main(${u}) {
    ${d}
  `}appendVariableUniforms(e){e.rank!==0&&(e.shape.startsWith("uniforms.")&&this.uniforms.push({name:e.shape.replace("uniforms.",""),type:"u32",length:e.rank}),e.strides.startsWith("uniforms.")&&this.uniforms.push({name:e.strides.replace("uniforms.",""),type:"u32",length:e.rank}))}declareVariable(e,t){if(e.usage==="internal")throw new Error("cannot use internal variable with declareVariable(). use registerInternalVariables() instead.");this.variables.push(e),this.appendVariableUniforms(e);let n=e.usage==="input"?"read":"read_write",s=e.usage==="atomicOutput"?"atomic<i32>":e.type.storage;return`@group(0) @binding(${t}) var<storage, ${n}> ${e.name}: array<${s}>;`}declareVariables(...e){return e.map(t=>this.declareVariable(t,this.variableIndex++)).join(`
`)}registerInternalVariable(e){if(e.usage!=="internal")throw new Error("cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.");this.internalVariables.push(e),this.appendVariableUniforms(e)}registerInternalVariables(...e){return e.forEach(t=>this.registerInternalVariable(t)),this}registerUniform(e,t,n=1){return this.uniforms.push({name:e,type:t,length:n}),this}registerUniforms(e){return this.uniforms=this.uniforms.concat(e),this}uniformDeclaration(){if(this.uniforms.length===0)return"";let e=[];for(let{name:t,type:n,length:s}of this.uniforms)if(s&&s>4)n==="f16"?e.push(`@align(16) ${t}:array<mat2x4<${n}>, ${Math.ceil(s/8)}>`):e.push(`${t}:array<vec4<${n}>, ${Math.ceil(s/4)}>`);else{let l=s==null||s===1?n:`vec${s}<${n}>`;e.push(`${t}:${l}`)}return`
      struct Uniforms { ${e.join(", ")} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(e=>e.impl()).join(`
`)+this.internalVariables.map(e=>e.impl()).join(`
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},Gb=(e,t)=>new md(e,t)}),bd,Qi,yd,_d,vd,wd,qe,Hb,Wb,jt=I(()=>{"use strict";K(),Z(),xe(),J(),bd=(e,t)=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(t.length!==0&&t.length!==e[0].dims.length)throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},Qi=(e,t)=>t.length!==0?t:[...new Array(e).keys()].reverse(),yd=(e,t)=>E.sortBasedOnPerm(e,Qi(e.length,t)),_d=(e,t,n,s)=>{let l=`fn perm(i: ${s.type.indices}) -> ${n.type.indices} {
    var a: ${n.type.indices};`;for(let u=0;u<t;++u)l+=`a[${e[u]}]=i[${u}];`;return l+="return a;}"},vd=(e,t)=>{let n=[],s=[];for(let l=0;l<e.length;++l)e[l]!==1&&n.push(e[l]),e[t[l]]!==1&&s.push(t[l]);return{newShape:n,newPerm:s}},wd=(e,t)=>{let n=0;for(let s=0;s<e.length;++s)if(t[e[s]]!==1){if(e[s]<n)return!1;n=e[s]}return!0},qe=(e,t)=>{let n=e.dataType,s=e.dims.length,l=Qi(s,t),u=yd(e.dims,l),d=e.dims,p=u,o=s<2||wd(l,e.dims),r;if(o)return r=f=>{let g=A("input",n,d,4),b=V("output",n,p,4);return`
  ${f.registerUniform("output_size","u32").declareVariables(g,b)}
  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let f=E.size(u);return{outputs:[{dims:u,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(f/64/4)},programUniforms:[{type:12,data:Math.ceil(f/4)}]}},getShaderSource:r};let{newShape:i,newPerm:a}=vd(e.dims,l),c=E.areEqual(a,[2,3,1]),h=E.areEqual(a,[3,1,2]);if(i.length===2||c||h){d=c?[i[0],i[1]*i[2]]:h?[i[0]*i[1],i[2]]:i,p=[d[1],d[0]];let f=16;return r=g=>{let b=A("a",n,d.length),y=V("output",n,p.length);return`
  ${g.registerUniform("output_size","u32").declareVariables(b,y)}
  var<workgroup> tile : array<array<${y.type.value}, ${f+1}>, ${f}>;
  ${g.mainStart([f,f,1])}
    let stride = (uniforms.output_shape[1] - 1) / ${f} + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * ${f}u + local_id.x;
    let input_row = workgroup_id_x * ${f}u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${b.getByIndices(`${b.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * ${f}u + local_id.x;
    let output_row = workgroup_id_y * ${f}u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${y.setByIndices(`${y.type.indices}(output_row, output_col)`,"tile[local_id.x][local_id.y]")}
    }
  }`},{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let g=E.size(u);return{outputs:[{dims:u,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(p[1]/f),y:Math.ceil(p[0]/f)},programUniforms:[{type:12,data:g},...W(d,p)]}},getShaderSource:r}}return r=f=>{let g=A("a",n,d.length),b=V("output",n,p.length);return`
  ${f.registerUniform("output_size","u32").declareVariables(g,b)}

  ${_d(l,s,g,b)}

  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${b.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${b.setByOffset("global_idx",g.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let f=E.size(u);return{outputs:[{dims:u,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:[{type:12,data:f},...W(d,p)]}},getShaderSource:r}},Hb=(e,t)=>{bd(e.inputs,t.perm),e.compute(qe(e.inputs[0],t.perm))},Wb=e=>ue({perm:e.perm})}),xd,$d,Td,Id,Sd,Od,Ed,Pd,Ad,kd,et,Kb,Xb,Zb,Jb,Qb,Yb,ey,ty,ry,ny,Px=I(()=>{"use strict";K(),Z(),J(),ds(),jt(),xd={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},$d={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},Td={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},Id={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},Sd=(e,t)=>{let n=[];for(let s=t-e;s<t;++s)n.push(s);return n},Od=(e,t)=>{let n=[],s=e.length;for(let u=0;u<s;u++)t.indexOf(u)===-1&&n.push(e[u]);let l=t.map(u=>e[u]);return[n,l]},Ed=(e,t)=>{let n=e.length+t.length,s=[],l=0;for(let u=0;u<n;u++)t.indexOf(u)===-1?s.push(e[l++]):s.push(1);return s},Pd=(e,t)=>{for(let n=0;n<e.length;++n)if(e[e.length-n-1]!==t-1-n)return!1;return!0},Ad=(e,t)=>{let n=[];if(!Pd(e,t)){for(let s=0;s<t;++s)e.indexOf(s)===-1&&n.push(s);e.forEach(s=>n.push(s))}return n},kd=(e,t,n,s,l,u,d)=>{let p=n[0].dims,o=E.size(u),r=E.size(d),i=A("_A",n[0].dataType,p),a=V("output",l,u),c=64;o===1&&(c=256);let h=`
          var<workgroup> aBestValues : array<f32, ${c}>;
       `,f=g=>`
        ${g.registerUniform("reduceSize","u32").declareVariables(i,a)}
        ${h}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${g.mainStart(c)}

          let outputIndex = global_idx / ${c};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${Td[s]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${c}) {
           let candidate = f32(${i.getByOffset("offset + k")});
           bestValue = ${xd[s]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${c}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${$d[s]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${a.setByOffset("outputIndex",`${s==="mean"?`${a.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${a.type.storage}(${Id[s]})`}`)};
         }
        }`;return{name:e,shaderCache:{hint:`${t};${c}`,inputDependencies:["type"]},getShaderSource:f,getRunData:()=>({outputs:[{dims:u,dataType:l}],dispatchGroup:{x:o},programUniforms:[{type:12,data:r}]})}},et=(e,t,n,s)=>{let l=e.inputs.length===1?n:Pa(e.inputs,n),u=l.axes;u.length===0&&!l.noopWithEmptyAxes&&(u=e.inputs[0].dims.map((h,f)=>f));let d=E.normalizeAxes(u,e.inputs[0].dims.length),p=d,o=e.inputs[0],r=Ad(p,e.inputs[0].dims.length);r.length>0&&(o=e.compute(qe(e.inputs[0],r),{inputs:[0],outputs:[-1]})[0],p=Sd(p.length,o.dims.length));let[i,a]=Od(o.dims,p),c=i;l.keepDims&&(c=Ed(i,d)),e.compute(kd(t,l.cacheKey,[o],s,e.inputs[0].dataType,c,a),{inputs:[o]})},Kb=(e,t)=>{et(e,"ReduceMeanShared",t,"mean")},Xb=(e,t)=>{et(e,"ReduceL1Shared",t,"l1")},Zb=(e,t)=>{et(e,"ReduceL2Shared",t,"l2")},Jb=(e,t)=>{et(e,"ReduceLogSumExpShared",t,"logSumExp")},Qb=(e,t)=>{et(e,"ReduceMaxShared",t,"max")},Yb=(e,t)=>{et(e,"ReduceMinShared",t,"min")},ey=(e,t)=>{et(e,"ReduceProdShared",t,"prod")},ty=(e,t)=>{et(e,"ReduceSumShared",t,"sum")},ry=(e,t)=>{et(e,"ReduceSumSquareShared",t,"sumSquare")},ny=(e,t)=>{et(e,"ReduceLogSumShared",t,"logSum")}}),tt,Dd,Gn,Pa,rt,zd,Nd,Cd,Rd,Bd,jd,Md,Fd,Ld,Vd,nt,iy,oy,ay,sy,uy,ly,dy,py,cy,hy,ds=I(()=>{"use strict";K(),Z(),xe(),J(),Px(),tt=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},Dd=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],Gn=(e,t,n,s,l,u,d=!1,p=!1)=>{let o=[],r=n[0].dims,i=r.length,a=E.normalizeAxes(l,i),c=!p&&a.length===0;r.forEach((g,b)=>{c||a.indexOf(b)>=0?d&&o.push(1):o.push(g)});let h=o.length,f=E.size(o);return{name:e,shaderCache:t,getShaderSource:g=>{let b=[],y=A("_A",n[0].dataType,i),m=V("output",u,h),v=s(y,m,a),w=v[2];for(let x=0,$=0;x<i;x++)c||a.indexOf(x)>=0?(d&&$++,w=`for(var j${x}: u32 = 0; j${x} < ${r[x]}; j${x}++) {
                  ${v[2].includes("last_index")?`let last_index = j${x};`:""}
                  ${y.indicesSet("input_indices",x,`j${x}`)}
                  ${w}
                }`):(b.push(`${y.indicesSet("input_indices",x,m.indicesGet("output_indices",$))};`),$++);return`

        ${g.registerUniform("output_size","u32").declareVariables(y,m)}

        ${g.mainStart()}
          ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${y.type.indices};
          let output_indices = ${m.offsetToIndices("global_idx")};

          ${b.join(`
`)}
          ${v[0]}       // init ops for reduce max/min
          ${v[1]}
          ${w}
          ${v[3]}
          ${v.length===4?m.setByOffset("global_idx","value"):v.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:o,dataType:u}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:[{type:12,data:f},...W(r,o)]})}},Pa=(e,t)=>{let n=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(s=>n.push(Number(s))),ue({axes:n,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},rt=(e,t,n,s)=>{let l=e.inputs,u=l.length===1?n:Pa(l,n);e.compute(Gn(t,{hint:u.cacheKey,inputDependencies:["rank"]},[l[0]],u.noopWithEmptyAxes&&u.axes.length===0?Dd:s,u.axes,l[0].dataType,u.keepDims,u.noopWithEmptyAxes),{inputs:[0]})},zd=(e,t)=>{tt(e.inputs),rt(e,"ReduceLogSum",t,(n,s)=>[`var value = ${s.type.storage}(0);`,"",`value += ${n.getByIndices("input_indices")};`,"value = log(value);"])},Nd=(e,t)=>{tt(e.inputs),rt(e,"ReduceL1",t,(n,s)=>[`var value = ${s.type.storage}(0);`,"",`value += abs(${n.getByIndices("input_indices")});`,""])},Cd=(e,t)=>{tt(e.inputs),rt(e,"ReduceL2",t,(n,s)=>[`var t = ${s.type.value}(0); var value = ${s.type.value}(0);`,"",`t = ${n.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},Rd=(e,t)=>{tt(e.inputs),rt(e,"ReduceLogSumExp",t,(n,s)=>[`var value = ${s.type.storage}(0);`,"",`value += exp(${n.getByIndices("input_indices")});`,"value = log(value);"])},Bd=(e,t)=>{tt(e.inputs),rt(e,"ReduceMax",t,(n,s,l)=>{let u=[];for(let d=0;d<n.rank;d++)(l.indexOf(d)>=0||l.length===0)&&u.push(n.indicesSet("input_indices",d,0));return[`${u.join(`
`)}`,`var value = ${n.getByIndices("input_indices")};`,`value = max(value, ${n.getByIndices("input_indices")});`,""]})},jd=(e,t)=>{tt(e.inputs),rt(e,"ReduceMean",t,(n,s,l)=>{let u=1;for(let d=0;d<n.rank;d++)(l.indexOf(d)>=0||l.length===0)&&(u*=e.inputs[0].dims[d]);return["var sum = f32(0);","",`sum += f32(${n.getByIndices("input_indices")});`,`let value = ${s.type.value}(sum / ${u});`]})},Md=(e,t)=>{tt(e.inputs),rt(e,"ReduceMin",t,(n,s,l)=>{let u=[];for(let d=0;d<n.rank;d++)(l.indexOf(d)>=0||l.length===0)&&u.push(`input_indices[${d}] = 0;`);return[`${u.join(`
`)}`,`var value = ${n.getByIndices("input_indices")};`,`value = min(value, ${n.getByIndices("input_indices")});`,""]})},Fd=(e,t)=>{tt(e.inputs),rt(e,"ReduceProd",t,(n,s)=>[`var value = ${s.type.storage}(1);`,"",`value *= ${n.getByIndices("input_indices")};`,""])},Ld=(e,t)=>{tt(e.inputs),rt(e,"ReduceSum",t,(n,s)=>[`var value = ${s.type.storage}(0);`,"",`value += ${n.getByIndices("input_indices")};`,""])},Vd=(e,t)=>{tt(e.inputs),rt(e,"ReduceSumSquare",t,(n,s)=>[`var t = ${s.type.value}(0); var value = ${s.type.value}(0);`,"",`t = ${n.getByIndices("input_indices")}; value += t * t;`,""])},nt=(e,t,n)=>{if(t.length===0)return n;let s=1,l=1;for(let u=0;u<t.length;u++)t.indexOf(u)===-1?s*=e[u]:l*=e[u];return l<32&&s>1024},iy=(e,t)=>{nt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?jd(e,t):Kb(e,t)},oy=(e,t)=>{nt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Nd(e,t):Xb(e,t)},ay=(e,t)=>{nt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Cd(e,t):Zb(e,t)},sy=(e,t)=>{nt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Rd(e,t):Jb(e,t)},uy=(e,t)=>{nt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Bd(e,t):Qb(e,t)},ly=(e,t)=>{nt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Md(e,t):Yb(e,t)},dy=(e,t)=>{nt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Fd(e,t):ey(e,t)},py=(e,t)=>{nt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Ld(e,t):ty(e,t)},cy=(e,t)=>{nt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?Vd(e,t):ry(e,t)},hy=(e,t)=>{nt(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?zd(e,t):ny(e,t)}}),Yi,fy,gy,Aa,Ax=I(()=>{"use strict";K(),xe(),ds(),Yi=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},fy=(e,t)=>{Yi(e.inputs);let n=(s,l,u)=>{let d=[];for(let p=0;p<s.rank;p++)(u.indexOf(p)>=0||u.length===0)&&d.push(`input_indices[${p}] = 0;`);return[`${d.join(`
`)}`,`var value = ${s.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${s.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${s.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",l.setByOffset("global_idx","best_index")]};e.compute(Gn("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],n,[t.axis],7,t.keepDims),{inputs:[0]})},gy=(e,t)=>{Yi(e.inputs);let n=(s,l,u)=>{let d=[];for(let p=0;p<s.rank;p++)(u.indexOf(p)>=0||u.length===0)&&d.push(`input_indices[${p}] = 0;`);return[`${d.join(`
`)}`,`var value = ${s.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${s.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${s.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",l.setByOffset("global_idx","best_index")]};e.compute(Gn("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],n,[t.axis],7,t.keepDims),{inputs:[0]})},Aa=e=>ue(e)}),Ud,On,qd,Gd,Hd,pn,Wd,my,ps=I(()=>{"use strict";K(),Z(),us(),J(),Ud=(e,t)=>{let n=e[0],s=e[1],l=e[2],u=e[3],d=e[4],p=e[5];if(d&&p)throw new Error("Attention cannot have both past and attention_bias");if(n.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let o=n.dims[0],r=n.dims[1],i=n.dims[2];if(l.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(s.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(s.dims[0]!==i)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(l.dims[0]!==s.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let a=l.dims[0]/3,c=a,h=c;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let v of t.qkvHiddenSizes)if(v%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");a=t.qkvHiddenSizes[0],c=t.qkvHiddenSizes[1],h=t.qkvHiddenSizes[2]}let f=r;if(a!==c)throw new Error("qkv_hidden_sizes first element should be same as the second");if(l.dims[0]!==a+c+h)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let g=0;if(d){if(c!==h)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(d.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(d.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(d.dims[1]!==o)throw new Error('Input "past" second dimension must be batch_size');if(d.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(d.dims[4]!==c/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||(g=d.dims[3])}let b=f+g,y=-1,m=0;if(u)throw new Error("Mask not supported");if(d)throw new Error("past is not supported");if(p){if(p.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(p.dims[0]!==o||p.dims[1]!==t.numHeads||p.dims[2]!==r||p.dims[3]!==b)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:o,sequenceLength:r,pastSequenceLength:g,kvSequenceLength:f,totalSequenceLength:b,maxSequenceLength:y,inputHiddenSize:i,hiddenSize:a,vHiddenSize:h,headSize:Math.floor(a/t.numHeads),vHeadSize:Math.floor(h/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:m,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},On=(e,t,n)=>t&&e?`
      let total_sequence_length_input = u32(${t.getByOffset("0")});
      let present_sequence_length = max(total_sequence_length_input, uniforms.past_sequence_length);
      let is_subsequent_prompt: bool = sequence_length > 1 && sequence_length != total_sequence_length_input;
      let is_first_prompt: bool = is_subsequent_prompt == false && sequence_length == total_sequence_length_input;
      total_sequence_length = u32(${e?.getByOffset("batchIdx")}) + 1;
      var past_sequence_length: u32 = 0;
      if (is_first_prompt == false) {
        past_sequence_length = total_sequence_length - sequence_length;
      }
       `:`
    ${n?"let past_sequence_length = uniforms.past_sequence_length":""};
    let present_sequence_length = total_sequence_length;
    `,qd=(e,t,n,s,l,u,d,p)=>{let o=we(d?1:u),r=64,i=u/o;i<r&&(r=32);let a=Math.ceil(u/o/r),c=[{type:12,data:t},{type:12,data:n},{type:12,data:s},{type:12,data:l},{type:12,data:i},{type:12,data:a}],h=Pe(e.dataType,o),f=Ee(1,o),g=["type"];d&&g.push("type"),p&&g.push("type");let b=y=>{let m=V("x",e.dataType,e.dims,o),v=[m],w=d?A("seq_lens",d.dataType,d.dims):void 0;w&&v.push(w);let x=p?A("total_sequence_length_input",p.dataType,p.dims):void 0;x&&v.push(x);let $=Ee(e.dataType),T=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${r}>;
  var<workgroup> thread_sum: array<f32, ${r}>;
  ${y.registerUniforms(T).declareVariables(...v)}
  ${y.mainStart([r,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${On(w,x,!1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${r}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${d?"u32(past_sequence_length + workgroup_id.y + 1)":"total_sequence_length"};
    var thread_max_vector = ${f}(-3.4028234663852886e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${f}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(o){case 1:return"thread_max_vector";case 2:return"max(thread_max_vector.x, thread_max_vector.y)";case 4:return"max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))";default:throw new Error(`Unsupported components: ${o}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.4028234663852886e+38f);
    for (var i = 0u; i < ${r}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${f}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${f}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(o){case 1:return"sum_vector";case 2:return"sum_vector.x + sum_vector.y";case 4:return"sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w";default:throw new Error(`Unsupported components: ${o}`)}})()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${r}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        x[offset + i] = ${m.type.value}(${$}(1.0) / ${$}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${f}(x[offset + i]);
        x[offset + i] = ${m.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${d?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${m.type.value}(${$}(0));
        }`:""};
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${r};${h};${o}`,inputDependencies:g},getShaderSource:b,getRunData:()=>({outputs:[],dispatchGroup:{x:1,y:l,z:t*n},programUniforms:c})}},Gd=(e,t,n,s,l,u,d,p,o)=>{let r=d+u.kvSequenceLength,i=[u.batchSize,u.numHeads,u.sequenceLength,r],a=e>1&&s,c=u.kvNumHeads?u.kvNumHeads:u.numHeads,h=a?[u.batchSize,c,r,u.headSize]:void 0,f=u.nReps?u.nReps:1,g=u.scale===0?1/Math.sqrt(u.headSize):u.scale,b=we(u.headSize),y=u.headSize/b,m=12,v={x:Math.ceil(r/m),y:Math.ceil(u.sequenceLength/m),z:u.batchSize*u.numHeads},w=[{type:12,data:u.sequenceLength},{type:12,data:y},{type:12,data:r},{type:12,data:u.numHeads},{type:12,data:u.headSize},{type:1,data:g},{type:12,data:d},{type:12,data:u.kvSequenceLength},{type:12,data:f}],x=a&&s&&E.size(s.dims)>0,$=["type","type"];x&&$.push("type"),l&&$.push("type"),p&&$.push("type"),o&&$.push("type");let T=[{dims:i,dataType:t.dataType,gpuDataType:0}];a&&T.push({dims:h,dataType:t.dataType,gpuDataType:0});let P=D=>{let R=A("q",t.dataType,t.dims,b),X=A("key",n.dataType,n.dims,b),j=[R,X];if(x){let M=A("past_key",s.dataType,s.dims,b);j.push(M)}l&&j.push(A("attention_bias",l.dataType,l.dims));let S=p?A("seq_lens",p.dataType,p.dims):void 0;S&&j.push(S);let ne=o?A("total_sequence_length_input",o.dataType,o.dims):void 0;ne&&j.push(ne);let _=V("output",t.dataType,i),O=[_];a&&O.push(V("present_key",t.dataType,h,b));let N=Ee(1,b),L=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${m}u;

  var<workgroup> tileQ: array<${R.type.storage}, ${m*m}>;
  var<workgroup> tileK: array<${R.type.storage}, ${m*m}>;
  ${D.registerUniforms(L).declareVariables(...j,...O)}
  ${D.mainStart([m,m,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${f===1?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${f===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${On(S,ne,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${x&&a?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${a?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${N}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${x&&a?`
              if (n + local_id.y < past_sequence_length) {
                tileK[idx] = past_key[pastKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
              } else if (n + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
                tileK[idx] = key[kOffset + (n + local_id.y - past_sequence_length) * uniforms.K + w + local_id.x];
              }`:`
          if (n + local_id.y < uniforms.kv_sequence_length) {
            tileK[idx] = key[kOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
          }`}
      ${a?`if (n + local_id.y < present_sequence_length) {
        present_key[presentKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x] = tileK[idx];
      }`:""}
      }
      workgroupBarrier();

      for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
          value += ${N}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(b){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw new Error(`Unsupported components: ${b}`)}})()};
        output[outputIdx] = ${_.type.value} (sum * uniforms.alpha) + ${l?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${b};${l!==void 0};${s!==void 0};${e}`,inputDependencies:$},getRunData:()=>({outputs:T,dispatchGroup:v,programUniforms:w}),getShaderSource:P}},Hd=(e,t,n,s,l,u,d=void 0,p=void 0)=>{let o=u+l.kvSequenceLength,r=l.nReps?l.nReps:1,i=l.vHiddenSize*r,a=e>1&&s,c=l.kvNumHeads?l.kvNumHeads:l.numHeads,h=a?[l.batchSize,c,o,l.headSize]:void 0,f=[l.batchSize,l.sequenceLength,i],g=12,b={x:Math.ceil(l.vHeadSize/g),y:Math.ceil(l.sequenceLength/g),z:l.batchSize*l.numHeads},y=[{type:12,data:l.sequenceLength},{type:12,data:o},{type:12,data:l.vHeadSize},{type:12,data:l.numHeads},{type:12,data:l.headSize},{type:12,data:i},{type:12,data:u},{type:12,data:l.kvSequenceLength},{type:12,data:r}],m=a&&s&&E.size(s.dims)>0,v=["type","type"];m&&v.push("type"),d&&v.push("type"),p&&v.push("type");let w=[{dims:f,dataType:t.dataType,gpuDataType:0}];a&&w.push({dims:h,dataType:t.dataType,gpuDataType:0});let x=$=>{let T=A("probs",t.dataType,t.dims),P=A("v",n.dataType,n.dims),D=[T,P];m&&D.push(A("past_value",s.dataType,s.dims));let R=d?A("seq_lens",d.dataType,d.dims):void 0;d&&D.push(R);let X=p?A("total_sequence_length_input",p.dataType,p.dims):void 0;p&&D.push(X);let j=[V("output",t.dataType,f)];a&&j.push(V("present_value",t.dataType,h));let S=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${g}u;
  var<workgroup> tileQ: array<${T.type.value}, ${g*g}>;
  var<workgroup> tileV: array<${T.type.value}, ${g*g}>;
  ${$.registerUniforms(S).declareVariables(...D,...j)}
  ${$.mainStart([g,g,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${r===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${r===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${On(R,X,!0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${m&&a?"let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;":""};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${a?"let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;":""}
   var value = ${T.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${m&&a?`
        if (w + local_id.y < past_sequence_length) {
          tileV[idx] = past_value[pastValueOffset + (w + local_id.y) * uniforms.N];
        } else if (w + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
          tileV[idx] = v[vOffset + (w + local_id.y - past_sequence_length) * uniforms.N];
        }
      `:`
            if (w + local_id.y < uniforms.kv_sequence_length) {
              tileV[idx] = v[vOffset + (w + local_id.y) * uniforms.N];
            }`}
        ${a?`
            if (w + local_id.y < present_sequence_length) {
          present_value[presentValueOffset + (w + local_id.y) * uniforms.N] = tileV[idx];
        }`:""}
      }
     workgroupBarrier();
     for (var k: u32 = 0u; k < TILE_SIZE && w+k < total_sequence_length; k++) {
       value += tileQ[TILE_SIZE * local_id.y + k] * tileV[TILE_SIZE * k + local_id.x];
     }
     workgroupBarrier();
   }

   // we need to transpose output from BNSH_v to BSND_v
   if (m < uniforms.M && n < uniforms.N) {
     let outputIdx = batchIdx * uniforms.M * uniforms.v_hidden_size + m * uniforms.v_hidden_size
       + headIdx * uniforms.N + n;
     output[outputIdx] = value;
   }
  }`};return{name:"AttentionScore",shaderCache:{hint:`${s!==void 0};${e}`,inputDependencies:v},getRunData:()=>({outputs:w,dispatchGroup:b,programUniforms:y}),getShaderSource:x}},pn=(e,t,n,s,l,u,d,p,o,r,i=void 0,a=void 0)=>{let c=Math.min(e.outputCount,1+(d?1:0)+(p?1:0)),h=c>1?d:void 0,f=c>1?p:void 0,g=c>1?r.pastSequenceLength:0,b=g+r.kvSequenceLength,y=o&&E.size(o.dims)>0?o:void 0,m=[t,n];h&&E.size(h.dims)>0&&m.push(h),y&&m.push(y),i&&m.push(i),a&&m.push(a);let v=e.compute(Gd(c,t,n,h,y,r,g,i,a),{inputs:m,outputs:c>1?[-1,1]:[-1]})[0];e.compute(qd(v,r.batchSize,r.numHeads,g,r.sequenceLength,b,i,a),{inputs:i&&a?[v,i,a]:[v],outputs:[]});let w=[v,s];f&&E.size(f.dims)>0&&w.push(f),i&&w.push(i),a&&w.push(a),e.compute(Hd(c,v,s,f,r,g,i,a),{inputs:w,outputs:c>1?[0,2]:[0]})},Wd=(e,t)=>{let n=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],s=t.sequenceLength,l=t.inputHiddenSize,u=t.headSize,d=12,p={x:Math.ceil(t.headSize/d),y:Math.ceil(t.sequenceLength/d),z:t.batchSize*t.numHeads},o=[e.inputs[0],e.inputs[1],e.inputs[2]],r=[{type:12,data:s},{type:12,data:l},{type:12,data:u},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],i=a=>{let c=V("output_q",o[0].dataType,n),h=V("output_k",o[0].dataType,n),f=V("output_v",o[0].dataType,n),g=A("input",o[0].dataType,o[0].dims),b=A("weight",o[1].dataType,o[1].dims),y=A("bias",o[2].dataType,o[2].dims),m=g.type.storage,v=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
  const TILE_SIZE = ${d}u;
  var<workgroup> tileInput: array<${m}, ${d*d}>;
  var<workgroup> tileWeightQ: array<${m}, ${d*d}>;
  var<workgroup> tileWeightK: array<${m}, ${d*d}>;
  var<workgroup> tileWeightV: array<${m}, ${d*d}>;
  ${a.registerUniforms(v).declareVariables(g,b,y,c,h,f)}
  ${a.mainStart([d,d,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${m}(0);
    var valueK = ${m}(0);
    var valueV = ${m}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileInput[TILE_SIZE * local_id.y + local_id.x] = input[inputOffset + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        let offset = n + (w + local_id.y) * uniforms.ldb;
        tileWeightQ[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetQ + offset];
        tileWeightK[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetK + offset];
        tileWeightV[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetV + offset];
      }
      workgroupBarrier();
      for (var k: u32 = 0u; k<TILE_SIZE && w+k < uniforms.K; k++) {
        let inputTileOffset = TILE_SIZE * local_id.y + k;
        let weightTileOffset = TILE_SIZE * k + local_id.x;
        valueQ += tileInput[inputTileOffset] * tileWeightQ[weightTileOffset];
        valueK += tileInput[inputTileOffset] * tileWeightK[weightTileOffset];
        valueV += tileInput[inputTileOffset] * tileWeightV[weightTileOffset];
      }

      workgroupBarrier();
    }

    let headOffset = (m * uniforms.N + n) % uniforms.head_size;
    valueQ += bias[headOffset + biasOffsetQ];
    valueK += bias[headOffset + biasOffsetK];
    valueV += bias[headOffset + biasOffsetV];

    let offset = workgroup_id.z * uniforms.M * uniforms.N;
    if (m < uniforms.M && n < uniforms.N) {
      let outputIdx = offset + m * uniforms.N + n;
      output_q[outputIdx] = valueQ;
      output_k[outputIdx] = valueK;
      output_v[outputIdx] = valueV;
    }
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:n,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:n,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:n,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:p,programUniforms:r}),getShaderSource:i},{inputs:o,outputs:[-1,-1,-1]})},my=(e,t)=>{let n=Ud(e.inputs,t),[s,l,u]=Wd(e,n);return pn(e,s,l,u,e.inputs[4],void 0,void 0,void 0,e.inputs[5],n)}}),Kd,Xd,Zd,by,kx=I(()=>{"use strict";Ce(),K(),Z(),xe(),J(),Kd=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let n=(s,l,u)=>{let d=l.length;if(d!==s.length)throw new Error(`${u}: num dimensions != ${d}`);l.forEach((p,o)=>{if(p!==s[o])throw new Error(`${u}: dim[${o}] do not match`)})};if(e[0].dims.length>1){let s=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);n(e[1].dims,s,"Invalid input scale"),n(e[2].dims,s,"Invalid input B"),n(e[3].dims,s,"Invalid input mean"),n(e[4].dims,s,"Invalid input var")}else n(e[1].dims,[1],"Invalid input scale"),n(e[2].dims,[1],"Invalid input B"),n(e[3].dims,[1],"Invalid input mean"),n(e[4].dims,[1],"Invalid input var")},Xd=(e,t)=>{let{epsilon:n,spatial:s,format:l}=t,u=e[0].dims,d=s?we(u[u.length-1]):1,p=l==="NHWC"&&u.length>1?d:1,o=E.size(u)/d,r=s,i=r?u.length:u,a=A("x",e[0].dataType,e[0].dims,d),c=A("scale",e[1].dataType,e[1].dims,p),h=A("bias",e[2].dataType,e[2].dims,p),f=A("inputMean",e[3].dataType,e[3].dims,p),g=A("inputVar",e[4].dataType,e[4].dims,p),b=V("y",e[0].dataType,i,d),y=()=>{let v="";if(s)v=`let cOffset = ${u.length===1?"0u":l==="NHWC"?`outputIndices[${u.length-1}] / ${d}`:"outputIndices[1]"};`;else if(l==="NCHW")v=`
            ${b.indicesSet("outputIndices","0","0")}
            let cOffset = ${b.indicesToOffset("outputIndices")};`;else{v=`var cIndices = ${c.type.indices}(0);
                       cIndices[0] = outputIndices[${u.length-1}];`;for(let w=1;w<c.rank;w++)v+=`cIndices[${w}] = outputIndices[${w}];`;v+=`let cOffset = ${c.indicesToOffset("cIndices")};`}return v},m=v=>`
  const epsilon = ${n};
  ${v.registerUniform("outputSize","u32").declareVariables(a,c,h,f,g,b)}
  ${v.mainStart()}
  ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${b.offsetToIndices(`global_idx * ${d}`)};
    ${y()}
    let scale = ${c.getByOffset("cOffset")};
    let bias = ${h.getByOffset("cOffset")};
    let inputMean = ${f.getByOffset("cOffset")};
    let inputVar = ${g.getByOffset("cOffset")};
    let x = ${a.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${b.setByOffset("global_idx","value")}
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${s}_${d}`,inputDependencies:r?["rank","type","type","type","type"]:void 0},getShaderSource:m,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:r?[{type:12,data:o},...W(u)]:[{type:12,data:o}]})}},Zd=e=>ue(e),by=(e,t)=>{let{inputs:n,outputCount:s}=e,l=Zd({...t,outputCount:s});if(Y.webgpu.validateInputContent&&Kd(n,l),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute(Xd(n,l))}}),Jd,Qd,yy,Dx=I(()=>{"use strict";Z(),J(),Jd=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},Qd=e=>{let t=e[0].dims,n=e[0].dims[2],s=E.size(t)/4,l=e[0].dataType,u=A("input",l,t,4),d=A("bias",l,[n],4),p=A("residual",l,t,4),o=V("output",l,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)}}),getShaderSource:r=>`
  const channels = ${n}u / 4;
  ${r.declareVariables(u,d,p,o)}

  ${r.mainStart()}
    ${r.guardAgainstOutOfBoundsWorkgroupSizes(s)}
    let value = ${u.getByOffset("global_idx")}
      + ${d.getByOffset("global_idx % channels")} + ${p.getByOffset("global_idx")};
    ${o.setByOffset("global_idx","value")}
  }`}},yy=e=>{Jd(e.inputs),e.compute(Qd(e.inputs))}}),Yd,ae,_y,vy,wy,xy,$y,Ty,Iy,Sy,Oy,ep,Ey,Py,Ay,ky,Yr,Dy,jn,zy,Ny,Cy,Ry,By,jy,My,Fy,Ly,Vy,Uy,qy,Gy,Hy,Wy,Ky,Xy,eo,Zy,ka,Da,Jy,Qy,Yy,tp,rp,e_,cs=I(()=>{"use strict";K(),Z(),xe(),J(),Yd=(e,t,n,s,l,u,d)=>{let p=Math.ceil(t/4),o="";typeof l=="string"?o=`${l}(a)`:o=l("a");let r=A("inputData",n,[p],4),i=V("outputData",s,[p],4),a=[{name:"vec_size",type:"u32"}];return d&&a.push(...d),`
      ${e.registerUniforms(a).declareVariables(r,i)}

  ${u??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${r.getByOffset("global_idx")};
    ${i.setByOffset("global_idx",o)}
  }`},ae=(e,t,n,s,l,u=e.dataType,d,p)=>{let o=[{type:12,data:Math.ceil(E.size(e.dims)/4)}];return d&&o.push(...d),{name:t,shaderCache:{hint:l,inputDependencies:["type"]},getShaderSource:r=>Yd(r,E.size(e.dims),e.dataType,u,n,s,p),getRunData:r=>({outputs:[{dims:e.dims,dataType:u}],dispatchGroup:{x:Math.ceil(E.size(r[0].dims)/64/4)},programUniforms:o})}},_y=e=>{e.compute(ae(e.inputs[0],"Abs","abs"))},vy=e=>{e.compute(ae(e.inputs[0],"Acos","acos"))},wy=e=>{e.compute(ae(e.inputs[0],"Acosh","acosh"))},xy=e=>{e.compute(ae(e.inputs[0],"Asin","asin"))},$y=e=>{e.compute(ae(e.inputs[0],"Asinh","asinh"))},Ty=e=>{e.compute(ae(e.inputs[0],"Atan","atan"))},Iy=e=>{e.compute(ae(e.inputs[0],"Atanh","atanh"))},Sy=e=>ue(e),Oy=(e,t)=>{let n;switch(t.to){case 10:n="vec4<f16>";break;case 1:n="vec4<f32>";break;case 12:n="vec4<u32>";break;case 6:n="vec4<i32>";break;case 9:n="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute(ae(e.inputs[0],"Cast",n,void 0,t.cacheKey,t.to))},ep=e=>{let t,n,s=e.length>=2&&e[1].data!==0,l=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=s?e[1].getFloat32Array()[0]:-34028234663852886e22,n=l?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=s?e[1].getUint16Array()[0]:64511,n=l?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return ue({min:t,max:n})},Ey=(e,t)=>{let n=t||ep(e.inputs),s=Ee(e.inputs[0].dataType);e.compute(ae(e.inputs[0],"Clip",l=>`clamp(${l}, vec4<${s}>(uniforms.min), vec4<${s}>(uniforms.max))`,void 0,n.cacheKey,void 0,[{type:e.inputs[0].dataType,data:n.min},{type:e.inputs[0].dataType,data:n.max}],[{name:"min",type:s},{name:"max",type:s}]),{inputs:[0]})},Py=e=>{e.compute(ae(e.inputs[0],"Ceil","ceil"))},Ay=e=>{e.compute(ae(e.inputs[0],"Cos","cos"))},ky=e=>{e.compute(ae(e.inputs[0],"Cosh","cosh"))},Yr=e=>ue(e),Dy=(e,t)=>{let n=Ee(e.inputs[0].dataType);e.compute(ae(e.inputs[0],"Elu",s=>`elu_vf32(${s})`,`
  const elu_alpha_ = ${n}(${t.alpha});

  fn elu_f32(a: ${n}) -> ${n} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${n}>) -> vec4<${n}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},jn=(e="f32")=>`
const r0: ${e} = 0.3275911;
const r1: ${e} = 0.254829592;
const r2: ${e} = -0.284496736;
const r3: ${e} = 1.421413741;
const r4: ${e} = -1.453152027;
const r5: ${e} = 1.061405429;

fn erf_vf32(v: vec4<${e}>) -> vec4<${e}> {
  let absv = abs(v);
  let x = 1.0 / (1.0 + r0 * absv);
  return sign(v) * (1.0 - ((((r5 * x + r4) * x + r3) * x + r2) * x + r1) * x * exp(-absv * absv));
}`,zy=e=>{let t=Ee(e.inputs[0].dataType);e.compute(ae(e.inputs[0],"Erf",n=>`erf_vf32(${n})`,jn(t)))},Ny=e=>{e.compute(ae(e.inputs[0],"Exp","exp"))},Cy=e=>{e.compute(ae(e.inputs[0],"Floor","floor"))},Ry=e=>{let t=Ee(e.inputs[0].dataType);e.compute(ae(e.inputs[0],"Gelu",n=>`0.5 * ${n} * (1.0 + erf_vf32(${n} * 0.7071067811865475))`,jn(t)))},By=(e,t)=>{let n=Ee(e.inputs[0].dataType);e.compute(ae(e.inputs[0],"LeakyRelu",s=>`select(leaky_relu_alpha_ * ${s}, ${s}, ${s} >= vec4<${n}>(0.0))`,`const leaky_relu_alpha_ = ${n}(${t.alpha});`,t.cacheKey))},jy=e=>{e.compute(ae(e.inputs[0],"Not",t=>`!${t}`))},My=e=>{e.compute(ae(e.inputs[0],"Neg",t=>`-${t}`))},Fy=e=>{e.compute(ae(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},Ly=e=>{let t=Ee(e.inputs[0].dataType);e.compute(ae(e.inputs[0],"Relu",n=>`select(vec4<${t}>(0.0), ${n}, ${n} > vec4<${t}>(0.0))`))},Vy=e=>{e.compute(ae(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},Uy=e=>ue(e),qy=(e,t)=>{let n=Ee(e.inputs[0].dataType);e.compute(ae(e.inputs[0],"HardSigmoid",s=>`max(vec4<${n}>(0.0), min(vec4<${n}>(1.0), ${t.alpha} * ${s} + vec4<${n}>(${t.beta})))`,void 0,t.cacheKey))},Gy=e=>{let t=Ee(e.inputs[0].dataType);e.compute(ae(e.inputs[0],"HardSwish",n=>`${n} * max(vec4<${t}>(0.0), min(vec4<${t}>(1.0), vec4<${t}>(${t}(1.0 / 6.0)) * ${n} + vec4<${t}>(0.5)))`))},Hy=e=>{e.compute(ae(e.inputs[0],"Sin","sin"))},Wy=e=>{e.compute(ae(e.inputs[0],"Sinh","sinh"))},Ky=e=>{e.compute(ae(e.inputs[0],"Sqrt","sqrt"))},Xy=e=>{e.compute(ae(e.inputs[0],"Tan","tan"))},eo=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,Zy=e=>{e.compute(ae(e.inputs[0],"Tanh",eo))},ka=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${eo("v")};
}
`,Da=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,Jy=e=>{let t=Ee(e.inputs[0].dataType);e.compute(ae(e.inputs[0],"FastGelu",Da,ka(t),void 0,e.inputs[0].dataType))},Qy=(e,t)=>{let n=Ee(e.inputs[0].dataType);return e.compute(ae(e.inputs[0],"ThresholdedRelu",s=>`select(vec4<${n}>(0.0), ${s}, ${s} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${n}>(${t.alpha});`,t.cacheKey)),0},Yy=e=>{e.compute(ae(e.inputs[0],"Log","log"))},tp=(e,t)=>`
const alpha = vec4<${e}>(${t});
const one = ${e}(1.0);
const zero = ${e}(0.0);

fn quick_gelu_impl(x: vec4<${e}>) -> vec4<${e}> {
  let v = x *alpha;
  var x1 : vec4<${e}>;
  for (var i = 0; i < 4; i = i + 1) {
    if (v[i] >= zero) {
      x1[i] = one / (one + exp(-v[i]));
    } else {
      x1[i] = one - one / (one + exp(v[i]));
    }
  }
  return x * x1;
}
`,rp=e=>`quick_gelu_impl(${e})`,e_=(e,t)=>{let n=Ee(e.inputs[0].dataType);e.compute(ae(e.inputs[0],"QuickGelu",rp,tp(n,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),np,ip,t_,zx=I(()=>{"use strict";Z(),J(),cs(),np=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},ip=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let n=A("input",e[0].dataType,e[0].dims,4),s=A("bias",e[0].dataType,[e[0].dims[2]],4),l=V("output",e[0].dataType,t,4),u=E.size(t)/4,d=Pe(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)}}),getShaderSource:p=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${p.declareVariables(n,s,l)}

  ${jn(d)}

  ${p.mainStart()}
    ${p.guardAgainstOutOfBoundsWorkgroupSizes(u)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${l.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},t_=e=>{np(e.inputs),e.compute(ip(e.inputs))}}),op,ap,it,r_,n_,i_,o_,a_,s_,u_,l_,d_,p_,Nx=I(()=>{"use strict";K(),Z(),J(),op=(e,t,n,s,l,u,d,p,o,r,i,a)=>{let c,h;typeof p=="string"?c=h=(m,v)=>`${p}((${m}),(${v}))`:typeof p=="function"?c=h=p:(c=p.scalar,h=p.vector);let f=V("outputData",i,s.length,4),g=A("aData",o,t.length,4),b=A("bData",r,n.length,4),y;if(l)if(u){let m=E.size(t)===1,v=E.size(n)===1,w=t.length>0&&t[t.length-1]%4===0,x=n.length>0&&n[n.length-1]%4===0;m||v?y=f.setByOffset("global_idx",h(m?`${g.type.value}(${g.getByOffset("0")}.x)`:g.getByOffset("global_idx"),v?`${b.type.value}(${b.getByOffset("0")}.x)`:b.getByOffset("global_idx"))):y=`
            let outputIndices = ${f.offsetToIndices("global_idx * 4u")};
            let offsetA = ${g.broadcastedIndicesToOffset("outputIndices",f)};
            let offsetB = ${b.broadcastedIndicesToOffset("outputIndices",f)};
            ${f.setByOffset("global_idx",h(d||w?g.getByOffset("offsetA / 4u"):`${g.type.value}(${g.getByOffset("offsetA / 4u")}[offsetA % 4u])`,d||x?b.getByOffset("offsetB / 4u"):`${b.type.value}(${b.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else y=f.setByOffset("global_idx",h(g.getByOffset("global_idx"),b.getByOffset("global_idx")));else{if(!u)throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");let m=(v,w,x="")=>{let $=`aData[indexA${w}][componentA${w}]`,T=`bData[indexB${w}][componentB${w}]`;return`
            let outputIndices${w} = ${f.offsetToIndices(`global_idx * 4u + ${w}u`)};
            let offsetA${w} = ${g.broadcastedIndicesToOffset(`outputIndices${w}`,f)};
            let offsetB${w} = ${b.broadcastedIndicesToOffset(`outputIndices${w}`,f)};
            let indexA${w} = offsetA${w} / 4u;
            let indexB${w} = offsetB${w} / 4u;
            let componentA${w} = offsetA${w} % 4u;
            let componentB${w} = offsetB${w} % 4u;
            ${v}[${w}] = ${x}(${c($,T)});
          `};i===9?y=`
            var data = vec4<u32>(0);
            ${m("data",0,"u32")}
            ${m("data",1,"u32")}
            ${m("data",2,"u32")}
            ${m("data",3,"u32")}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:y=`
            ${m("outputData[global_idx]",0)}
            ${m("outputData[global_idx]",1)}
            ${m("outputData[global_idx]",2)}
            ${m("outputData[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(g,b,f)}

        ${a??""}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${y}
      }`},ap=(e,t,n,s,l,u,d=n.dataType)=>{let p=n.dims.map(Number),o=s.dims.map(Number),r=!E.areEqual(p,o),i=p,a=E.size(p),c=!1,h=!1,f=[r];if(r){let g=$r.calcShape(p,o,!1);if(!g)throw new Error("Can't perform binary op on the given tensors");i=g.slice(),a=E.size(i);let b=E.size(p)===1,y=E.size(o)===1,m=p.length>0&&p[p.length-1]%4===0,v=o.length>0&&o[o.length-1]%4===0;f.push(b),f.push(y),f.push(m),f.push(v);let w=1;for(let x=1;x<i.length;x++){let $=p[p.length-x],T=o[o.length-x];if($===T)w*=$;else break}w%4===0?(h=!0,c=!0):(b||y||m||v)&&(c=!0)}else c=!0;return f.push(c),{name:e,shaderCache:{hint:t+f.map(g=>g.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:g=>op(g,p,o,i,c,r,h,l,n.dataType,s.dataType,d,u),getRunData:()=>({outputs:[{dims:i,dataType:d}],dispatchGroup:{x:Math.ceil(a/64/4)},programUniforms:[{type:12,data:Math.ceil(E.size(i)/4)},...W(p,o,i)]})}},it=(e,t,n,s,l,u)=>{e.compute(ap(t,l??"",e.inputs[0],e.inputs[1],n,s,u))},r_=e=>{it(e,"Add",(t,n)=>`${t}+${n}`)},n_=e=>{it(e,"Div",(t,n)=>`${t}/${n}`)},i_=e=>{it(e,"Equal",{scalar:(t,n)=>`u32(${t}==${n})`,vector:(t,n)=>`vec4<u32>(${t}==${n})`},void 0,void 0,9)},o_=e=>{it(e,"Mul",(t,n)=>`${t}*${n}`)},a_=e=>{let t=A("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;it(e,"Pow",{scalar:(n,s)=>`pow_custom(${n},${s})`,vector:(n,s)=>`pow_vector_custom(${n},${s})`},`
    fn pow_custom(a : ${t}, b : ${t}) -> ${t} {
      if (b == ${t}(0.0)) {
        return ${t}(1.0);
      } else if (a < ${t}(0.0) && f32(b) != floor(f32(b))) {
        return ${t}(pow(f32(a), f32(b))); // NaN
      }
      return select(sign(a), ${t}(1.0), round(f32(abs(b) % ${t}(2.0))) != 1.0) * ${t}(${t==="i32"?"round":""}(pow(f32(abs(a)), f32(b))));
    }
    fn pow_vector_custom(a : vec4<${t}>, b : vec4<${t}>) -> vec4<${t}> {
      // TODO: implement vectorized pow
      return vec4<${t}>(pow_custom(a.x, b.x), pow_custom(a.y, b.y), pow_custom(a.z, b.z), pow_custom(a.w, b.w));
    }
      `)},s_=e=>{it(e,"Sub",(t,n)=>`${t}-${n}`)},u_=e=>{it(e,"Greater",{scalar:(t,n)=>`u32(${t}>${n})`,vector:(t,n)=>`vec4<u32>(${t}>${n})`},void 0,void 0,9)},l_=e=>{it(e,"Less",{scalar:(t,n)=>`u32(${t}<${n})`,vector:(t,n)=>`vec4<u32>(${t}<${n})`},void 0,void 0,9)},d_=e=>{it(e,"GreaterOrEqual",{scalar:(t,n)=>`u32(${t}>=${n})`,vector:(t,n)=>`vec4<u32>(${t}>=${n})`},void 0,void 0,9)},p_=e=>{it(e,"LessOrEqual",{scalar:(t,n)=>`u32(${t}<=${n})`,vector:(t,n)=>`vec4<u32>(${t}<=${n})`},void 0,void 0,9)}}),sp,up,lp,dp,c_,h_,Cx=I(()=>{"use strict";K(),Z(),xe(),J(),sp=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let n=0,s=e[n],l=s.dataType,u=s.dims.length;e.forEach((d,p)=>{if(p!==n){if(d.dataType!==l)throw new Error("input tensors should be one type");if(d.dims.length!==u)throw new Error("input tensors should have the same shape");d.dims.forEach((o,r)=>{if(r!==t&&o!==s.dims[r])throw new Error("non concat dimensions must match")})}})},up=(e,t)=>`
  fn calculateInputIndex(index: u32) -> u32 {
    let sizeInConcatAxis = array<u32, ${e}u>(${t});
    for (var i: u32 = 0u; i < ${e}; i += 1u ) {
      if (index < sizeInConcatAxis[i]) {
        return i;
      }
    }
    return ${e}u;
  }`,lp=(e,t)=>{let n=e.length,s=[];for(let l=0;l<n;++l){let u=t.setByOffset("global_idx",e[l].getByIndices("indices"));n===1?s.push(u):l===0?s.push(`if (inputIndex == ${l}u) { ${u} }`):l===n-1?s.push(`else { ${u} }`):s.push(`else if (inputIndex == ${l}) { ${u} }`)}return s.join(`
`)},dp=(e,t,n,s)=>{let l=E.size(n),u=new Array(e.length),d=new Array(e.length),p=0,o=[],r=[],i=[{type:12,data:l}];for(let g=0;g<e.length;++g)p+=e[g].dims[t],u[g]=p,r.push(e[g].dims.length),d[g]=A(`input${g}`,s,r[g]),o.push("rank"),i.push({type:12,data:u[g]});for(let g=0;g<e.length;++g)i.push(...W(e[g].dims));i.push(...W(n));let a=V("output",s,n.length),c=a.indicesGet("indices",t),h=Array.from(Array(u.length).keys()).map(g=>`uniforms.sizeInConcatAxis${g}`).join(","),f=g=>`

  ${(()=>{g.registerUniform("outputSize","u32");for(let b=0;b<e.length;b++)g.registerUniform(`sizeInConcatAxis${b}`,"u32");return g.declareVariables(...d,a)})()}

  ${up(u.length,h)}

  ${g.mainStart()}
    ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    var indices = ${a.offsetToIndices("global_idx")};

    let inputIndex = calculateInputIndex(${c});
    if (inputIndex != 0u) {
      let sizeInConcatAxis = array<u32, ${u.length}u>(${h});
      ${c} -= sizeInConcatAxis[inputIndex - 1u];
    }

    ${lp(d,a)}
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:o},getRunData:()=>({outputs:[{dims:n,dataType:s}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:i}),getShaderSource:f}},c_=(e,t)=>{let n=e.inputs,s=n[0].dims,l=E.normalizeAxis(t.axis,s.length);sp(n,l);let u=s.slice();u[l]=n.reduce((p,o)=>p+(o.dims.length>l?o.dims[l]:0),0);let d=n.filter(p=>E.size(p.dims)>0);e.compute(dp(d,l,u,n[0].dataType),{inputs:d})},h_=e=>ue({axis:e.axis})}),lr,dr,pr,hs,fr=I(()=>{"use strict";K(),Z(),lr=(e,t,n="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${n}(uniforms.clip_min)), ${t}(${n}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${n}(uniforms.alpha) * value + ${n}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${n}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},dr=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},pr=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},hs=e=>{let t=e?.activation||"";if(t==="HardSigmoid"){let[n,s]=e?.activation_params||[.2,.5];return{activation:t,alpha:n,beta:s}}else if(t==="Clip"){let[n,s]=e?.activation_params||[jb,Mb];return{activation:t,clipMax:s,clipMin:n}}else if(t==="LeakyRelu"){let[n]=e?.activation_params||[.01];return{activation:t,alpha:n}}return{activation:t}}}),De,f_,fs=I(()=>{"use strict";De=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},f_=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),g_,Rx=I(()=>{"use strict";g_=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),an,gs,ms=I(()=>{"use strict";K(),Z(),J(),fr(),an=(e,t,n,s,l)=>{let u=s-n;return`
      ${Array.from({length:n}).map((d,p)=>`
      if (${q(t.shape,p,t.rank)} != 1) {
        ${t.indicesSet(e,p,q(l,p+u,s))}
      } else {
        ${t.indicesSet(e,p,0)}
      }`).join("")}
`},gs=(e,t,n,s,l=!1,u)=>{let d=e[0].dims,p=e[1].dims,o=d[d.length-2],r=p[p.length-1],i=d[d.length-1],a=we(r),c=we(i),h=we(o),f=E.size(n)/a/h,g=e.length>2,b=s?s.slice(0,-2):n.slice(0,-2),y=[E.size(b),o,r],m=[{type:12,data:f},{type:12,data:o},{type:12,data:r},{type:12,data:i}];dr(t,m),m.push(...W(b,d,p)),g&&m.push(...W(e[2].dims)),m.push(...W(y));let v=w=>{let x=ls("batch_dims",e[0].dataType,b.length),$=A("a",e[0].dataType,d.length,c),T=A("b",e[1].dataType,p.length,a),P=V("output",e[0].dataType,y.length,a),D=Pe(P.type.tensor),R=lr(t,P.type.value,D),X=[$,T],j="";if(g){let _=l?a:1;X.push(A("bias",e[2].dataType,e[2].dims.length,_)),j=`${l?`value += bias[col / ${_}];`:`value += ${P.type.value}(bias[row + i]);`}`}let S=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];pr(t,S);let ne=()=>{let _=`var a_data: ${$.type.value};`;for(let O=0;O<c;O++)_+=`
              let b_data${O} = b[(b_offset + (k + ${O}) * uniforms.N + col) / ${a}];`;for(let O=0;O<h;O++){_+=`a_data = a[(a_offset + (row + ${O}) * uniforms.K + k) / ${c}];`;for(let N=0;N<c;N++)_+=`
            values[${O}] = fma(${T.type.value}(a_data${c===1?"":`[${N}]`}), b_data${N}, values[${O}]);
`}return _};return`
  ${w.registerUniforms(S).registerInternalVariables(x).declareVariables(...X,P)}
  ${w.mainStart()}
    ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${a})) * ${a};
    var index1 = global_idx / (uniforms.N / ${a});
    let stride1 = uniforms.M / ${h};
    let row = (index1 % stride1) * ${h};
    let batch = index1 / stride1;

    ${n.length===2?"":`let batch_indices = ${x.offsetToIndices("batch")};`}

    var a_indices: ${$.type.indices};
    ${an("a_indices",$,$.rank-2,x.rank,"batch_indices")}
    ${$.indicesSet("a_indices",$.rank-2,0)}
    ${$.indicesSet("a_indices",$.rank-1,0)}
    let a_offset = ${$.indicesToOffset("a_indices")};

    var b_indices: ${T.type.indices};
    ${an("b_indices",T,T.rank-2,x.rank,"batch_indices")}
    ${T.indicesSet("b_indices",T.rank-2,0)}
    ${T.indicesSet("b_indices",T.rank-1,0)}
    let b_offset = ${T.indicesToOffset("b_indices")};
    var values: array<${P.type.value}, ${h}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${c}) {
      ${ne()}
    }
    for (var i = 0u; i < ${h}u; i++) {
      var value = values[i];
      ${j}
      ${R}
      let cur_indices = ${P.type.indices}(batch, row + i, col);
      let offset = ${P.indicesToOffset("cur_indices")};
      ${P.setByOffset(`offset / ${a}`,"value")};
    }
  }
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${a};${c};${h};${l}`,inputDependencies:g?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:u?u(n):n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:m}),getShaderSource:v}}}),pp,cp,za,to,hp,Na,fp,Hn,bs=I(()=>{"use strict";K(),Z(),J(),fr(),ms(),fs(),pp=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,cp=(e,t)=>e?`
        let ACached0 = mm_Asub[k * innerElementSize][localRow];
        let ACached1 = mm_Asub[k * innerElementSize + 1][localRow];
        let ACached2 = mm_Asub[k * innerElementSize + 2][localRow];
        ${t===3?"":"let ACached3 = mm_Asub[k * innerElementSize + 3][localRow];"}
        for (var i = 0; i < rowPerThread; i = i + 1) {
          acc[i] = BCached0 * ACached0[i] + acc[i];
          acc[i] = BCached1 * ACached1[i] + acc[i];
          acc[i] = BCached2 * ACached2[i] + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached3[i] + acc[i];"}
        }`:`
        for (var i = 0; i < rowPerThread; i = i + 1) {
          let ACached = mm_Asub[tileRow + i][k];
          acc[i] = BCached0 * ACached.x + acc[i];
          acc[i] = BCached1 * ACached.y + acc[i];
          acc[i] = BCached2 * ACached.z + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached.w + acc[i];"}
        }`,za=(e,t,n="f32",s,l=!1,u=32,d=!1,p=32)=>{let o=t[1]*e[1],r=t[0]*e[0],i=l?o:u,a=l?u:o,c=i/t[0],h=u/t[1];if(!((l&&c===4&&e[1]===4||!l&&(c===3||c===4))&&i%t[0]===0&&u%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${l} is true, innerElementSize ${c} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${c} must be 3 or 4.
  tileAWidth ${i} must be divisible by workgroupSize[0]${t[0]}. tileInner ${u} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${c}<${n}>, ${i/c}>, ${a}>;
var<workgroup> mm_Bsub: array<array<vec4<${n}>, ${r/e[0]}>, ${u}>;

const rowPerThread = ${e[1]};
const colPerThread = ${e[0]};
const innerElementSize = ${c};
const tileInner = ${u};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
  let localRow = i32(localId.y);
  let tileRow = localRow * rowPerThread;
  let tileCol = i32(localId.x);

  let globalRow =i32(globalId.y) * rowPerThread;
  let globalCol = i32(globalId.x);
  let batch = ${d?"0":"i32(globalId.z)"};
  ${s?`let batchIndices = ${s.offsetToIndices("u32(batch)")};`:""}
  let globalRowStart = i32(workgroupId.y) * ${o};

  let num_tiles = ${d?`${Math.ceil(p/u)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${d?`i32(globalId.z) * ${p}`:"0"};

  var acc: array<vec4<${n}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${h};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${pp(l,s)}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${h}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${s?", batchIndices":""});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${c===3?"":"let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${cp(l,c)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},to=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,hp=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",Na=(e,t,n="f32",s,l=!1,u=32,d=!1,p=32,o=!1)=>{let r=e[1]*t[1],i=e[0]*t[0],a=l?r:u,c=l?u:r;if(!(c%t[1]===0&&a%t[0]===0&&u%t[1]===0))throw new Error(`tileAHight ${c} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${a} must be divisible by workgroupSize[0]${t[0]}, tileInner ${u} must be divisible by workgroupSize[1]${t[1]}`);let h=c/t[1],f=a/t[0],g=u/t[1],b=o?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${r};
    let globalColStart = i32(workgroupId.x) * ${i};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${c}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${a}; inputCol = inputCol + ${t[0]}) {
          ${to(l,s)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${u}; inputRow = inputRow + ${t[1]}) {
            for (var inputCol = localCol; inputCol < ${i}; inputCol = inputCol + ${t[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${s?", batchIndices":""});
        }
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      var BCached : array<${n}, colPerThread>;
      for (var k = 0; k < tileInner; k = k + 1) {
        for (var inner = 0; inner < colPerThread; inner = inner + 1) {
          BCached[inner] = mm_Bsub[k][localCol + inner * ${t[0]}];
        }
        for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let ACached = ${l?`mm_Asub[k][localRow + innerRow * ${t[1]}];`:`mm_Asub[localRow + innerRow * ${t[1]}][k];`}
          for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
            acc[innerRow][innerCol] = acc[innerRow][innerCol] +
                ACached * BCached[innerCol];
          }
        }
      }
      workgroupBarrier();
    }
    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      let gRow = globalRowStart + localRow + innerRow * ${t[1]};
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        let gCol = globalColStart + localCol + innerCol * ${t[0]};
        mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
      }
    }
    `:`
let tileRow = i32(localId.y) * rowPerThread;
let tileCol = i32(localId.x) * colPerThread;

let globalRow = i32(globalId.y) * rowPerThread;
let globalCol = i32(globalId.x) * colPerThread;
let globalRowStart = i32(workgroupId.y) * ${r};

let tileRowA = i32(localId.y) * ${h};
let tileColA = i32(localId.x) * ${f};
let tileRowB = i32(localId.y) * ${g};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${h}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${f}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${to(l,s)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${g}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${s?", batchIndices":""});
    }
  }
  kStart = kStart + tileInner;
  workgroupBarrier();

  // Compute acc values for a single thread.
  var BCached : array<${n}, colPerThread>;
  for (var k = 0; k < tileInner; k = k + 1) {
    for (var inner = 0; inner < colPerThread; inner = inner + 1) {
      BCached[inner] = mm_Bsub[k][tileCol + inner];
    }

    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      ${hp(l)}
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        acc[innerRow][innerCol] = acc[innerRow][innerCol] + ACached * BCached[innerCol];
      }
    }
  }

  workgroupBarrier();
}

for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
  for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
    mm_write(batch, globalRow + innerRow, globalCol + innerCol,
        acc[innerRow][innerCol]);
  }
}
`;return`
  var<workgroup> mm_Asub : array<array<${n}, ${a}>, ${c}>;
  var<workgroup> mm_Bsub : array<array<${n}, ${i}>, ${u}>;
  const rowPerThread = ${e[1]};
  const colPerThread = ${e[0]};
  const tileInner = ${u};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${d?"0":"i32(globalId.z)"};
    ${s?`let batchIndices = ${s.offsetToIndices("u32(batch)")};`:""}
    let num_tiles = ${d?`${Math.ceil(p/u)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${d?`i32(globalId.z) * ${p}`:"0"};

    var acc : array<array<${n}, colPerThread>, rowPerThread>;
    ${b}
  }
`},fp=(e,t,n,s,l=!1)=>{let[u,d,p,o]=s,r=Pe(s[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${u.type.indices}) -> ${De(e,r)} {
      var value = ${De(e,r)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${d.type.indices};
        ${an("aIndices",d,d.rank-2,u.rank,"batchIndices")}
        ${d.indicesSet("aIndices",d.rank-2,"u32(row)")}
        ${d.indicesSet("aIndices",d.rank-1,"u32(colIn)")}
        value = ${d.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${u.type.indices}) -> ${De(e,r)} {
      var value = ${De(e,r)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${p.type.indices};
        ${an("bIndices",p,p.rank-2,u.rank,"batchIndices")}
        ${p.indicesSet("bIndices",p.rank-2,"u32(row)")}
        ${p.indicesSet("bIndices",p.rank-1,"u32(colIn)")}
        value = ${p.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${De(e,r)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t?`value = value + ${l?"bias[colIn]":`${De(e,r)}(bias[row])`};`:""}
        ${n}
        ${o.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `},Hn=(e,t,n,s,l=!1,u)=>{let d=e[0].dims,p=e[1].dims,o=d.slice(0,-2),r=p.slice(0,-2),i=s?s.slice(0,-2):n.slice(0,-2),a=E.size(i),c=d[d.length-2],h=d[d.length-1],f=p[p.length-1],g=h%4===0&&f%4===0,b=c<=8?[4,1,1]:[4,4,1],y=[8,8,1],m=[Math.ceil(f/y[0]/b[0]),Math.ceil(c/y[1]/b[1]),Math.ceil(a/y[2]/b[2])],v=g?4:1,w=[...o,c,h/v],x=w.length,$=[...r,h,f/v],T=$.length,P=[a,c,f/v],D=[{type:6,data:c},{type:6,data:f},{type:6,data:h}];dr(t,D),D.push(...W(i,w,$));let R=["rank","rank"],X=e.length>2;X&&(D.push(...W(e[2].dims)),R.push("rank")),D.push(...W(P));let j=S=>{let ne=i.length,_=ls("batchDims",e[0].dataType,ne,1),O=Pe(e[0].dataType),N=A("a",e[0].dataType,x,v),L=A("b",e[1].dataType,T,v),M=V("result",e[0].dataType,P.length,v),G=[N,L];if(X){let ge=l?v:1;G.push(A("bias",e[2].dataType,e[2].dims.length,ge))}let k=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];pr(t,k);let U=Pe(M.type.tensor),B=lr(t,M.type.value,U),C=fp(v,X,B,[_,N,L,M],l);return`
  ${S.registerUniforms(k).registerInternalVariables(_).declareVariables(...G,M)}
  ${C}
  ${g?za(b,y,O,_):Na(b,y,O,_)}
                   `};return{name:"MatMul",shaderCache:{hint:`${b};${t.activation};${g};${l}`,inputDependencies:R},getRunData:()=>({outputs:[{dims:u?u(n):n,dataType:e[0].dataType}],dispatchGroup:{x:m[0],y:m[1],z:m[2]},programUniforms:D}),getShaderSource:j}}}),gp,m_,Bx=I(()=>{"use strict";K(),_t(),J(),fr(),fs(),Rx(),bs(),gp=(e,t,n,s,l=!1,u,d=4,p=4,o=4,r="f32")=>{let i=D=>{switch(D){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${r}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${D} is not supported.`)}},a=D=>{switch(D){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${D} is not supported.`)}},c=e?`
    let coord = vec4<i32>(batch, xRow, xCol, xCh);
    `:`
    let coord = vec4<i32>(batch, xCh, xRow, xCol);
    `,h=e?`
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    `:`
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `,f=e?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])",g=e?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])",b=e?"row":"col",y=e?"col":"row",m=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${b} / outWidth;
    let outCol = ${b} % outWidth;

    let WRow = ${y} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${y} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${y} % inChannels;
    var resData = ${De(d,r)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${f} && xCol >= 0 && xCol < ${g}) {
      ${c}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${i(d)}
    }
    return resData;`,v=e?t&&s?`
    let col = colIn * ${d};
    ${m}`:`
    let col = colIn * ${d};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${m}
    }
    return ${De(d,r)}(0.0);`:s&&n?`
    let col = colIn * ${d};
    ${m}`:`
    let col = colIn * ${d};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${m}
    }
    return ${De(d,r)}(0.0);`,w=e?s&&n?a(p):`
    let col = colIn * ${p};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${a(p)}
    }
    return ${De(p,r)}(0.0);`:`
    let col = colIn * ${p};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${a(p)}
    }
    return ${De(p,r)}(0.0);`,x=De(o,r),$=De(e?d:p,r),T=De(e?p:d,r),P=lr(u,x,r);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${$} {
      ${e?v:w}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${T} {
      ${e?w:v}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${x}) {
      let col = colIn * ${o};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${h}
      ${f_(l)}
      ${P}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},m_=(e,t,n,s,l,u,d,p,o)=>{let r=t.format==="NHWC",i=r?e[0].dims[3]:e[0].dims[1],a=n[0],c=r?n[2]:n[3],h=r?n[1]:n[2],f=r?n[3]:n[1],g=r&&(i%4===0||i%3===0)&&f%4===0,b=r?f:c*h,y=r?c*h:f,m=[8,8,1],v=s<=8?[4,1,1]:[4,4,1],w=[Math.ceil(b/m[0]/v[0]),Math.ceil(y/m[1]/v[1]),Math.ceil(a/m[2]/v[2])];ie("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${w}`);let x=g?r&&i%4!==0?3:4:1,$=m[1]*v[1],T=m[0]*v[0],P=Math.max(m[0]*x,m[1]),D=s%$===0,R=l%T===0,X=u%P===0,j=g?[x,4,4]:[1,1,1],S=[{type:6,data:s},{type:6,data:l},{type:6,data:u},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];dr(t,S),S.push(...W(e[0].dims,e[1].dims));let ne=["rank","rank"];d&&(S.push(...W(e[2].dims)),ne.push("rank")),S.push(...W(n));let _=O=>{let N=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];pr(t,N);let L=g?4:1,M=Pe(e[0].dataType),G=`
      fn setOutputAtIndex(flatIndex : i32, value : ${g?`vec4<${M}>`:M}) {
        result[flatIndex] = ${g?`vec4<${M}>`:M}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${g?`vec4<${M}>`:M}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${g?"/ 4":""}, value);
      }`,k=A("x",e[0].dataType,e[0].dims.length,x===3?1:x),U=A("w",e[1].dataType,e[1].dims.length,L),B=[k,U],C=V("result",e[0].dataType,n.length,L);if(d){let ge=A("bias",e[2].dataType,e[2].dims.length,L);B.push(ge),G+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${g?`vec4<${M}>`:M} {
          return bias[coords.${r?"w":"y"}${g?"/ 4":""}];
        }`}return`
        ${g_("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${O.registerUniforms(N).declareVariables(...B,C)}
        ${G}
        ${gp(r,D,R,X,d,t,j[0],j[1],j[2],M)}
        ${g?za(v,m,M,void 0,!r,P):Na(v,m,M,void 0,!r,P,!1,void 0,p)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${x};${g};${D};${R};${X};${$};${T};${P}`,inputDependencies:ne},getRunData:()=>({outputs:[{dims:o?o(n):n,dataType:e[0].dataType}],dispatchGroup:{x:w[0],y:w[1],z:w[2]},programUniforms:S}),getShaderSource:_}}}),mp,ro,Fr,bp,no,yp,b_,y_,jx=I(()=>{"use strict";K(),_t(),Z(),J(),fr(),fs(),mp=e=>{let t=1;for(let n=0;n<e.length;n++)t*=e[n];return t},ro=e=>typeof e=="number"?[e,e,e]:e,Fr=(e,t)=>t<=1?e:e+(e-1)*(t-1),bp=(e,t,n,s=1)=>{let l=Fr(t,s);return Math.floor((e[0]*(n-1)-n+l)/2)},no=(e,t,n,s,l)=>{l==null&&(l=bp(e,t[0],s[0]));let u=[0,0,0,n];for(let d=0;d<3;d++)e[d]+2*l>=t[d]&&(u[d]=Math.trunc((e[d]-t[d]+2*l)/s[d]+1));return u},yp=(e,t,n,s,l,u,d,p,o,r)=>{let i,a,c,h;if(e==="VALID"&&(e=0),typeof e=="number"){i={top:e,bottom:e,left:e,right:e,front:e,back:e};let f=no([t,n,s,1],[p,o,r],1,[l,u,d],e);a=f[0],c=f[1],h=f[2]}else if(Array.isArray(e)){if(!e.every((g,b,y)=>g===y[0]))throw Error(`Unsupported padding parameter: ${e}`);i={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let f=no([t,n,s,1],[p,o,r],1,[l,u,d],e[0]);a=f[0],c=f[1],h=f[2]}else if(e==="SAME_UPPER"){a=Math.ceil(t/l),c=Math.ceil(n/u),h=Math.ceil(s/d);let f=(a-1)*l+p-t,g=(c-1)*u+o-n,b=(h-1)*d+r-s,y=Math.floor(f/2),m=f-y,v=Math.floor(g/2),w=g-v,x=Math.floor(b/2),$=b-x;i={top:v,bottom:w,left:x,right:$,front:y,back:m}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:i,outDepth:a,outHeight:c,outWidth:h}},b_=(e,t,n,s,l,u=!1,d="channelsLast")=>{let p,o,r,i,a;if(d==="channelsLast")[p,o,r,i,a]=e;else if(d==="channelsFirst")[p,a,o,r,i]=e;else throw new Error(`Unknown dataFormat ${d}`);let[c,,h,f,g]=t,[b,y,m]=ro(n),[v,w,x]=ro(s),$=Fr(h,v),T=Fr(f,w),P=Fr(g,x),{padInfo:D,outDepth:R,outHeight:X,outWidth:j}=yp(l,o,r,i,b,y,m,$,T,P),S=u?c*a:c,ne=[0,0,0,0,0];return d==="channelsFirst"?ne=[p,S,R,X,j]:d==="channelsLast"&&(ne=[p,R,X,j,S]),{batchSize:p,dataFormat:d,inDepth:o,inHeight:r,inWidth:i,inChannels:a,outDepth:R,outHeight:X,outWidth:j,outChannels:S,padInfo:D,strideDepth:b,strideHeight:y,strideWidth:m,filterDepth:h,filterHeight:f,filterWidth:g,effectiveFilterDepth:$,effectiveFilterHeight:T,effectiveFilterWidth:P,dilationDepth:v,dilationHeight:w,dilationWidth:x,inShape:e,outShape:ne,filterShape:t}},y_=(e,t,n,s,l,u)=>{let d=u==="channelsLast",p=d?e[0].dims[3]:e[0].dims[1],o=!1,r=[64,1,1],i={x:n.map((m,v)=>v)},a=[Math.ceil(mp(i.x.map(m=>n[m]))/r[0]),1,1];ie("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${a}`);let c=o?d&&p%4!==0?3:4:1,h=E.size(n),f=[{type:12,data:h},{type:12,data:s},{type:12,data:l},{type:12,data:t.strides},{type:12,data:t.dilations}];dr(t,f),f.push(...W(e[0].dims,e[1].dims));let g=["rank","rank"],b=e.length===3;b&&(f.push(...W(e[2].dims)),g.push("rank")),f.push(...W(n));let y=m=>{let v=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:s.length},{name:"pads",type:"u32",length:l.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];pr(t,v);let w=o?4:1,x=Pe(e[0].dataType),$=A("x",e[0].dataType,e[0].dims.length,c===3?1:c),T=A("W",e[1].dataType,e[1].dims.length,w),P=[$,T],D=V("result",e[0].dataType,n.length,w),R="";if(b){let S=A("bias",e[2].dataType,e[2].dims.length,w);P.push(S),R+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${o?`vec4<${x}>`:x} {
          return bias[${d?q("coords",4,5):q("coords",1,5)}${o?"/ 4":""}];
        }`}let X=De(c,x),j=lr(t,X,x);return`
            ${R}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${x} {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${$.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${x} {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${T.getByIndices("aIndices")};
            }
          ${m.registerUniforms(v).declareVariables(...P,D)}
          ${m.mainStart()}
          ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${D.offsetToIndices("global_idx")};
              let batch = ${q("coords",0,$.rank)};
              let d2 = ${d?q("coords",$.rank-1,$.rank):q("coords",1,$.rank)};
              let xFRCCorner = vec3<u32>(${d?q("coords",1,$.rank):q("coords",2,$.rank)},
              ${d?q("coords",2,$.rank):q("coords",3,$.rank)},
              ${d?q("coords",3,$.rank):q("coords",4,$.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${d?q("uniforms.x_shape",1,$.rank):q("uniforms.x_shape",2,$.rank)};
              let xShapeZ = ${d?q("uniforms.x_shape",2,$.rank):q("uniforms.x_shape",3,$.rank)};
              let xShapeW = ${d?q("uniforms.x_shape",3,$.rank):q("uniforms.x_shape",4,$.rank)};
              let xShapeU = ${d?q("uniforms.x_shape",4,$.rank):q("uniforms.x_shape",1,$.rank)};
              let inputDepthNearestVec4 = (xShapeU / 4) * 4;
              let inputDepthVec4Remainder = xShapeU % 4;

              var value = ${x}(0);
              for (var wF = 0u; wF < uniforms.filter_dims[0]; wF++) {
                let xF = xFCorner + wF * uniforms.dilations[0];
                if (xF < 0 || xF >= xShapeY) {
                  continue;
                }

                for (var wR = 0u; wR < uniforms.filter_dims[1]; wR++) {
                  let xR = xRCorner + wR * uniforms.dilations[1];
                  if (xR < 0 || xR >= xShapeZ) {
                    continue;
                  }

                  for (var wC = 0u; wC < uniforms.filter_dims[2]; wC++) {
                    let xC = xCCorner + wC * uniforms.dilations[2];
                    if (xC < 0 || xC >= xShapeW) {
                      continue;
                    }

                    for (var d1 = 0u; d1 < inputDepthNearestVec4; d1 += 4) {
                      ${d?`let xValues = vec4<${x}>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<${x}>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<${x}>(
                              getW(d2, d1, wF, wR, wC),
                              getW(d2, d1 + 1, wF, wR, wC),
                              getW(d2, d1 + 2, wF, wR, wC),
                              getW(d2, d1 + 3, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                    if (inputDepthVec4Remainder == 1) {
                        ${d?`value += getX(batch, xF, xR, xC, inputDepthNearestVec4)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`:`value += getX(batch, inputDepthNearestVec4, xF, xR, xC)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`}
                    } else if (inputDepthVec4Remainder == 2) {
                      ${d?`let xValues = vec2<${x}>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<${x}>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<${x}>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${d?`let xValues = vec3<${x}>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<${x}>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<${x}>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${b?"value = value + getBiasByOutputCoords(coords)":""};
              ${j}
              result[global_idx] = ${x}(value);
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${d};${c};${b}`,inputDependencies:g},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:a[0],y:a[1],z:a[2]},programUniforms:f}),getShaderSource:y}}}),__,v_,Mx=I(()=>{"use strict";K(),Z(),J(),fr(),__=(e,t,n,s)=>{let l=e.length>2,u=l?"value += b[output_channel];":"",d=e[0].dims,p=e[1].dims,o=t.format==="NHWC",r=o?n[3]:n[1],i=r/t.group,a=o&&i>=4?we(r):1,c=E.size(n)/a,h=[{type:12,data:c},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:i}];dr(t,h),h.push(...W(d,[p[0],p[1],p[2],p[3]/a]));let f=l?["rank","rank","rank"]:["rank","rank"];h.push(...W([n[0],n[1],n[2],n[3]/a]));let g=b=>{let y=V("output",e[0].dataType,n.length,a),m=Pe(y.type.tensor),v=lr(t,y.type.value,m),w=A("x",e[0].dataType,d.length),x=A("w",e[1].dataType,p.length,a),$=[w,x];l&&$.push(A("b",e[2].dataType,e[2].dims,a));let T=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];pr(t,T);let P=o?`
      for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[0]; wHeight++) {
        let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

        if (xHeight < 0u || xHeight >= uniforms.x_shape[1]) {
          continue;
        }

        for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[1]; wWidth++) {
          let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
          if (xWidth < 0u || xWidth >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[2]; wInChannel++) {
            let input_channel = in_channel_offset + wInChannel;
            let xVal = ${w.get("batch","xHeight","xWidth","input_channel")};
            let wVal = ${x.get("wHeight","wWidth","wInChannel","output_channel")};
            value += xVal * wVal;
          }
        }
      }
      `:`
      for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[1]; wInChannel++) {
        let input_channel = in_channel_offset + wInChannel;
        for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[2]; wHeight++) {
          let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

          if (xHeight < 0u || xHeight >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[3]; wWidth++) {
            let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
            if (xWidth < 0u || xWidth >= uniforms.x_shape[3]) {
              continue;
            }

            let xVal = ${w.get("batch","input_channel","xHeight","xWidth")};
            let wVal = ${x.get("output_channel","wInChannel","wHeight","wWidth")};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${b.registerUniforms(T).declareVariables(...$,y)}

  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${y.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${o?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${o?1:2}], outputIndices[${o?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${a} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${o?2:1}];

    var value: ${y.type.value} = ${y.type.value}(0);
    ${P}
    ${u}
    ${v}
    ${y.setByOffset("global_idx","value")}
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${a}`,inputDependencies:f},getRunData:()=>({outputs:[{dims:s?s(n):n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:h}),getShaderSource:g}},v_=(e,t,n,s)=>{let l=e.length>2,u=we(n[3]),d=we(n[2]),p=E.size(n)/u/d,o=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/u],r=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/u],i=[n[0],n[1],n[2],n[3]/u],a=[{type:12,data:p},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];dr(t,a),a.push(...W(o,r,i));let c=(d-1)*t.strides[1]+r[1],h=f=>{let g=V("output",e[0].dataType,i.length,u),b=Pe(g.type.tensor),y=lr(t,g.type.value,b),m=A("x",e[0].dataType,o.length,u),v=A("w",e[1].dataType,r.length,u),w=[m,v];l&&w.push(A("b",e[2].dataType,e[2].dims,u));let x=l?"value += b[output_channel];":"",$=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return pr(t,$),`
  ${f.registerUniforms($).declareVariables(...w,g)}
  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let width0 = uniforms.output_shape[3];
    let output_channel = global_idx % width0;
    var index1 = global_idx / width0;
    let width1 = uniforms.output_shape[2] / ${d}u;
    let col = (index1 % width1) * ${d}u;
    index1 = index1 / width1;
    let row = index1 % uniforms.output_shape[1];
    let batch = index1 / uniforms.output_shape[1];

    let x_corner = vec2<i32>(i32(row), i32(col)) * uniforms.strides - uniforms.pads;

    var x_vals: array<${m.type.value}, ${c}>;
    var values: array<${g.type.value}, ${d}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${r[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${c}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${m.get("batch","u32(x_height)","u32(x_width)","input_channel")};
          } else {
            x_vals[i] = ${m.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${r[1]}; w_width++) {
          let w_val = ${v.get("w_height","w_width","0","output_channel")};
          for (var i = 0u; i < ${d}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${d}u; i++) {
      var value = values[i];
      ${x}
      ${y}
      ${g.set("batch","row","col + i","output_channel","value")};
    }
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${u};${d};${c};${r[0]};${r[1]}`,inputDependencies:l?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:s?s(n):n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:a}),getShaderSource:h}}}),_p,En,vp,Pn,Ca,io,wp,xp,Ra,Fx=I(()=>{"use strict";Z(),Bx(),jx(),bs(),Mx(),fr(),ms(),jt(),_p=(e,t,n,s,l,u)=>{let d=e[0],p=e.slice(u?1:2,u?3:4),o=p.length,r=t[0],i=t.slice(2).map((c,h)=>c+(c-1)*(n[h]-1)),a=p.map((c,h)=>c+s[h]+s[h+o]).map((c,h)=>Math.floor((c-i[h]+l[h])/l[h]));return a.splice(0,0,d),a.splice(u?3:1,0,r),a},En=[2,3,1,0],vp=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let n=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],s=e[1].dims[1]*t.group;if(n!==s)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let l=e[0].dims.length-2;if(t.dilations.length!==l)throw new Error(`dilations should be ${l}D`);if(t.strides.length!==l)throw new Error(`strides should be ${l}D`);if(t.pads.length!==l*2)throw new Error(`pads should be ${l*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},Pn=(e,t)=>{let n=e.kernelShape.slice();n.length<t[1].dims.length-2&&n.push(...Array(t[1].dims.length-2-n.length).fill(0));for(let u=2;u<t[1].dims.length;++u)n[u-2]===0&&(n[u-2]=t[1].dims[u]);let s=e.pads.slice();qn.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,n,s,e.format==="NHWC",e.autoPad);let l=Object.assign({},e);return Object.assign(l,{kernelShape:n,pads:s}),l},Ca=e=>{let t=hs(e),n=e.format,s=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],l=e.dilations,u=e.group,d=e.kernel_shape,p=e.pads,o=e.strides,r=e.w_is_const();return{autoPad:s,format:n,dilations:l,group:u,kernelShape:d,pads:p,strides:o,wIsConst:r,...t,cacheKey:`${e.format};${t.activation};`}},io=(e,t,n,s)=>{let l=n.format==="NHWC",u=_p(t[0].dims,t[1].dims,n.dilations,n.pads,n.strides,l);if(n.group!==1){let $=[t[0]];if(l){let T=e.kernelCustomData.wT??e.compute(qe(t[1],En),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=T),$.push(T)}else $.push(t[1]);t.length===3&&$.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&l&&t[1].dims[0]===n.group&&t[1].dims[1]===1&&n.dilations[0]===1&&n.dilations[1]===1?e.compute(v_($,n,u,s),{inputs:$}):e.compute(__($,n,u,s),{inputs:$});return}let d=t.length===3,p=t[0].dims[l?1:2],o=t[0].dims[l?2:3],r=t[0].dims[l?3:1],i=t[1].dims[2],a=t[1].dims[3],c=u[l?1:2],h=u[l?2:3],f=u[l?3:1],g=l&&i===p&&a===o&&n.pads[0]===0&&n.pads[1]===0;if(g||i===1&&a===1&&n.dilations[0]===1&&n.dilations[1]===1&&n.strides[0]===1&&n.strides[1]===1&&n.pads[0]===0&&n.pads[1]===0){let $=u[0],T,P,D,R=[];if(l){let S=e.kernelCustomData.wT??e.compute(qe(t[1],En),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];if(n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=S),g){let ne=p*o*r;T=t[0].reshape([1,$,ne]),P=S.reshape([1,ne,f]),D=[1,$,f]}else T=t[0].reshape([$,p*o,r]),P=S.reshape([1,r,f]),D=[$,c*h,f];R.push(T),R.push(P)}else T=t[0].reshape([$,r,p*o]),P=t[1].reshape([1,f,r]),D=[$,f,c*h],R.push(P),R.push(T);d&&R.push(t[2]);let X=D[2],j=R[0].dims[R[0].dims.length-1];X<8&&j<8?e.compute(gs(R,n,u,D,l,s),{inputs:R}):e.compute(Hn(R,n,u,D,l,s),{inputs:R});return}let b=!0,y=e.kernelCustomData.wT??e.compute(qe(t[1],En),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=y);let m=[t[0],y];d&&m.push(t[2]);let v=l?c*h:f,w=l?f:c*h,x=i*a*r;e.compute(m_(m,n,u,v,w,x,d,b,s),{inputs:m})},wp=(e,t)=>{let n=t.format==="NHWC",s=[e.inputs[0].reshape(n?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&s.push(e.inputs[2]);let l=[0,t.pads[0],0,t.pads[1]],u=[1].concat(t.strides),d=[1].concat(t.dilations),p=[1].concat(t.kernelShape),o=Pn({...t,pads:l,strides:u,dilations:d,kernelShape:p},s);io(e,s,o,r=>n?[r[0],r[2],r[3]]:[r[0],r[1],r[3]])},xp=(e,t,n)=>{let s=n.format==="NHWC"?"channelsLast":"channelsFirst",l=Pn(n,t),u=n.autoPad==="NOTSET"?n.pads:n.autoPad,d=b_(t[0].dims,t[1].dims,n.strides,n.dilations,u,!1,s);e.compute(y_(t,l,d.outShape,[d.filterDepth,d.filterHeight,d.filterWidth],[d.padInfo.front,d.padInfo.top,d.padInfo.left],s))},Ra=(e,t)=>{if(vp(e.inputs,t),e.inputs[0].dims.length===3)wp(e,t);else if(e.inputs[0].dims.length===5)xp(e,e.inputs,t);else{let n=Pn(t,e.inputs);io(e,e.inputs,n)}}}),w_,Lx=I(()=>{"use strict";K(),_t(),Z(),J(),w_=(e,t,n)=>{let s=e.length>2,l=t.outputShape,u=t.format==="NHWC",d=t.group,p=e[1].dims,o=p[2]/d,r=p[3],i=u?we(o):1,a=u&&r===1&&o>=4,c=a?Math.floor(o/4)*4:Math.floor(o/i)*i,h=o-c,f=u?we(r):1,g=u?r===1?i:f:1,b=E.size(l)/f,y=[Math.ceil(b/64),1,1];ie("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${y}`);let m=["rank","rank"],v=[t.strides[0],t.strides[1]],w=[t.kernelShape[u?1:2],t.kernelShape[u?2:3]],x=[t.dilations[0],t.dilations[1]],$=[w[0]+(t.dilations[0]<=1?0:(t.kernelShape[u?1:2]-1)*(t.dilations[0]-1)),w[1]+(t.dilations[1]<=1?0:(t.kernelShape[u?2:3]-1)*(t.dilations[1]-1))],T=[$[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),$[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],P=[{type:12,data:b},{type:12,data:v},{type:12,data:w},{type:12,data:x},{type:12,data:$},{type:6,data:T},{type:12,data:c},{type:12,data:o},{type:12,data:r},...W(e[0].dims,e[1].dims)];s&&(P.push(...W(e[2].dims)),m.push("rank")),P.push(...W(l));let D=R=>{let X=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:v.length},{name:"filter_dims",type:"u32",length:w.length},{name:"dilations",type:"u32",length:w.length},{name:"effective_filter_dims",type:"u32",length:$.length},{name:"pads",type:"i32",length:T.length},{name:"input_channels_per_group_int",type:"u32"},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],j=Pe(e[0].dataType),S=u?1:2,ne=u?2:3,_=u?3:1,O=A("W",e[1].dataType,e[1].dims.length,g),N=A("Dy",e[0].dataType,e[0].dims.length,i),L=[N,O];s&&L.push(A("bias",e[2].dataType,[l[_]].length,f));let M=V("result",e[0].dataType,l.length,f),G=()=>{let B="";if(a)i===4?B+=`
        let xValue = ${N.getByOffset("x_offset")};
        let wValue = ${O.getByOffset("w_offset")};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;`:i===2?B+=`
          dotProd = dotProd + dot(vec4<${j}>(${N.getByOffset("x_offset")}, ${N.getByOffset("x_offset + 1u")}), vec4<${j}>(${O.getByOffset("w_offset")}, ${O.getByOffset("w_offset + 1u")}));
          x_offset += 2u;
          w_offset += 2u;`:i===1&&(B+=`
          dotProd = dotProd + dot(vec4<${j}>(${N.getByOffset("x_offset")}, ${N.getByOffset("x_offset + 1u")}, ${N.getByOffset("x_offset + 2u")}, ${N.getByOffset("x_offset + 3u")}), vec4<${j}>(${O.getByOffset("w_offset")}, ${O.getByOffset("w_offset + 1u")}, ${O.getByOffset("w_offset + 2u")}, ${O.getByOffset("w_offset + 3u")}));
          x_offset += 4u;
          w_offset += 4u;`);else if(B+=`
                  let xValue = ${u?N.getByOffset(`${N.indicesToOffset(`${N.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${i}`):N.get("batch","inputChannel","idyR","idyC")};
        `,i===1)B+=`
          let w_offset = ${O.indicesToOffset(`${O.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
          let wValue = ${O.getByOffset(`w_offset / ${g}`)};
          dotProd = dotProd + xValue * wValue;`;else for(let C=0;C<i;C++)B+=`
            let wValue${C} = ${O.getByOffset(`${O.indicesToOffset(`${O.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${C}, wOutChannel)`)} / ${g}`)};
            dotProd = dotProd + xValue[${C}] * wValue${C};`;return B},k=()=>{if(h===0)return"";if(!a)throw new Error(`packInputAs4 ${a} is not true.`);let B="";if(i===1){B+="dotProd = dotProd";for(let C=0;C<h;C++)B+=`
            + ${N.getByOffset(`x_offset + ${C}`)} * ${O.getByOffset(`w_offset + ${C}`)}`;B+=";"}else if(i===2){if(h!==2)throw new Error(`Invalid inputChannelsRemainder ${h}.`);B+=`
          let xValue = ${N.getByOffset("x_offset")};
          let wValue = ${O.getByOffset("w_offset")};
          dotProd = dotProd + dot(xValue, wValue);`}return B},U=`
            let outputIndices = ${M.offsetToIndices(`global_idx * ${f}`)};
            let batch = ${M.indicesGet("outputIndices",0)};
            let d1 = ${M.indicesGet("outputIndices",_)};
            let r = ${M.indicesGet("outputIndices",S)};
            let c = ${M.indicesGet("outputIndices",ne)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${M.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${j}(dyRCorner) + ${j}(wR)) / ${j}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${j}(uniforms.Dy_shape[${S}]) || fract(dyR) > 0.0 ||
                  wRPerm < 0) {
                continue;
              }
              let idyR: u32 = u32(dyR);
              var wC: u32 = 0;
              if (uniforms.dilations.y == 1) {
                // Minimum wC >= 0 that satisfies (dyCCorner + wC) % (uniforms.strides.y) == 0
                wC = u32(((dyCCorner + i32(uniforms.strides.y) - 1) / i32(uniforms.strides.y)) * i32(uniforms.strides.y) - dyCCorner);
              }
              for (; wC < uniforms.effective_filter_dims.y; wC = wC + 1) {
                if (wC % uniforms.dilations.y != 0) {
                  continue;
                }
                let dyC = (${j}(dyCCorner) + ${j}(wC)) / ${j}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${j}(uniforms.Dy_shape[${ne}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                ${a?`
                var x_offset = ${N.indicesToOffset(`${N.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${i};
                var w_offset = ${O.indicesToOffset(`${O.type.indices}(wRPerm, wCPerm, inputChannel, wOutChannel)`)} / ${g};
                  `:""}
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group_int; d2 = d2 + ${a?4:i}) {
                  ${G()}
                  inputChannel = inputChannel + ${a?4:i};
                }
                ${k()}
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${s?` + bias[d1 / ${f}]`:""};
            ${M.setByOffset("global_idx","value")};
          `;return`
    ${R.registerUniforms(X).declareVariables(...L,M)}
      ${R.mainStart()}
      ${R.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${U}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};${i}${g}${f}${a}${h}`,inputDependencies:m},getRunData:()=>({dispatchGroup:{x:y[0],y:y[1],z:y[2]},outputs:[{dims:n?n(l):l,dataType:e[0].dataType}],programUniforms:P}),getShaderSource:D}}}),$p,Tp,Ip,oo,x_,Sp,ao,Op,$_,Vx=I(()=>{"use strict";Lx(),fr(),jt(),$p=(e,t,n,s,l,u)=>(e-1)*t+n+(s-1)*l+1-u,Tp=(e,t,n,s,l)=>{let u=Math.floor(e/2);t==="SAME_UPPER"?(n[s]=u,n[l]=e-u):t==="SAME_LOWER"&&(n[s]=e-u,n[l]=u)},Ip=(e,t,n,s,l,u,d,p,o,r)=>{let i=e.length-2,a=r.length===0;o.length<i&&o.push(...Array(i-o.length).fill(0));let c=e[0],h=t[p?3:1]*l;for(let f=0,g=e.length-i-(p?1:0);f<i;++f,++g){let b=e[g],y=a?b*d[f]:r[f],m=$p(b,d[f],u[f],t[g],n[f],y);Tp(m,s,u,f,f+i),a&&r.push(d[f]*(b-1)+o[f]+(t[g]-1)*n[f]+1-u[f]-u[f+i])}r.splice(0,0,c),r.splice(p?3:1,0,h)},oo=(e,t)=>{let n=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((a,c)=>a*c,1)===0){n.length=0;for(let a=2;a<t[1].dims.length;++a)n.push(t[1].dims[a])}let s=e.format==="NHWC";n.splice(0,0,t[1].dims[0]),n.splice(s?3:1,0,t[1].dims[1]);let l=e.pads.slice(),u=e.outputShape.slice(),d=e.outputPadding.slice(),p=t[0].dims,o=e.dilations.slice();if(o.reduce((a,c)=>a+c,0)===0){let a=t[0].dims.length-2;o=new Array(a).fill(1)}let r=e.strides.slice();if(r.reduce((a,c)=>a+c,0)===0){let a=t[0].dims.length-2;r=new Array(a).fill(1)}Ip(p,n,o,e.autoPad,e.group,l,r,s,d,u);let i=Object.assign({},e);return Object.assign(i,{kernelShape:n,pads:l,outputPadding:d,outputShape:u,dilations:o,strides:r}),i},x_=e=>{let t=hs(e),n=e.format,s=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],l=e.dilations,u=e.group??1,d=e.kernelShape,p=e.pads,o=e.strides,r=e.wIsConst(),i=e.outputPadding,a=e.outputShape;return{autoPad:s,format:n,dilations:l,group:u,kernelShape:d,outputPadding:i,outputShape:a,pads:p,strides:o,wIsConst:r,...t,cacheKey:`${e.format};${t.activation};`}},Sp=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let n=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],s=e[1].dims[0];if(n!==s)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let l=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==l))throw new Error("invalid bias");let u=e[0].dims.length-2;if(t.dilations.reduce((d,p)=>d+p,0)>0&&t.dilations.length!==u)throw new Error(`dilations should be ${u}D`);if(t.strides.reduce((d,p)=>d+p,0)>0&&t.strides.length!==u)throw new Error(`strides should be ${u}D`);if(t.pads.reduce((d,p)=>d+p,0)>0&&t.pads.length!==u*2)throw new Error(`pads should be ${u*2}D`);if(t.outputPadding.length!==u&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${u}D`);if(t.kernelShape.reduce((d,p)=>d+p,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},ao=(e,t,n,s)=>{let l=e.kernelCustomData.wT??e.compute(qe(t[1],[2,3,0,1]),{inputs:[1],outputs:[n.wIsConst?-2:-1]})[0];n.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=l);let u=[t[0],l];t.length===3&&u.push(t[2]),e.compute(w_(u,n,s),{inputs:u})},Op=(e,t)=>{let n=t.format==="NHWC",s=[e.inputs[0].reshape(n?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&s.push(e.inputs[2]);let l=t.kernelShape;(l.length===0||l[0]===0)&&(l=[e.inputs[1].dims[2]]);let u=t.dilations;(u.length===0||u[0]===0)&&(u=[1]);let d=t.strides;(d.length===0||d[0]===0)&&(d=[1]);let p=t.pads;p.length===0&&(p=[0,0]),p=[0,p[0],0,p[1]],d=[1].concat(d),u=[1].concat(u),l=[1].concat(l);let o=t.outputPadding;o=[0].concat(o);let r=oo({...t,pads:p,strides:d,dilations:u,kernelShape:l,outputPadding:o},s);ao(e,s,r,i=>n?[i[0],i[2],i[3]]:[i[0],i[1],i[3]])},$_=(e,t)=>{if(Sp(e.inputs,t),e.inputs[0].dims.length===3)Op(e,t);else{let n=oo(t,e.inputs);ao(e,e.inputs,n)}}}),Ep,T_,I_,Ux=I(()=>{"use strict";K(),Z(),xe(),J(),Ep=(e,t,n,s)=>{let l=E.size(t),u=t.length,d=A("input",e,u),p=V("output",e,u),o=n.dataType===6?n.getInt32Array()[0]:Number(n.getBigInt64Array()[0]),r=E.normalizeAxis(o,u),i=a=>{let c=` i32(${d.indicesGet("inputIndices","uniforms.axis")}) `,h=q("uniforms.input_shape","uniforms.axis",u),f=s.reverse?c+(s.exclusive?" + 1":""):"0",g=s.reverse?h:c+(s.exclusive?"":" + 1");return`
                ${a.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(d,p)}
                ${a.mainStart()}
                  ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${p.offsetToIndices("global_idx")};
                  var sum = ${p.type.value}(0);
                  let first : i32 = ${f};
                  let last : i32 = ${g};
                  for (var i : i32 = first; i < last; i++) {
                    ${d.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${d.getByIndices("inputIndices")};
                  }
                  ${p.setByOffset("global_idx","sum")};
                }`};return{name:"CumSum",shaderCache:{hint:s.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:[{type:12,data:l},{type:12,data:r},...W(t,t)]}),getShaderSource:i}},T_=(e,t)=>{let n=e.inputs[0].dims,s=e.inputs[0].dataType,l=e.inputs[1];e.compute(Ep(s,n,l,t),{inputs:[0]})},I_=e=>{let t=e.exclusive===1,n=e.reverse===1;return ue({exclusive:t,reverse:n})}}),Pp,Ap,kp,S_,O_,qx=I(()=>{"use strict";K(),Z(),xe(),J(),Pp=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},Ap=(e,t,n,s)=>{let l=[];l.push(`fn perm(i: ${s.type.indices}) -> ${n.type.indices} {
    var a: ${n.type.indices};`);for(let u=0;u<t;++u)l.push(n.indicesSet("a",e[u],`i[${u}]`));return l.push("return a;}"),l.join(`
`)},kp=(e,t)=>{let n,s,l,u,d,p,o=t.format==="NHWC",r=t.blocksize,i=t.mode==="DCR";o?([n,s,l,u]=e.dims,d=i?[n,s,l,r,r,u/r**2]:[n,s,l,u/r**2,r,r],p=i?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([n,s,l,u]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],d=i?[n,r,r,u/r**2,s,l]:[n,u/r**2,r,r,s,l],p=i?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let a=e.reshape(d),c=a.dims.length,h=e.dataType,f=A("a",h,c),g=V("output",h,c),b=y=>`
  ${y.registerUniform("output_size","u32").declareVariables(f,g)}

  ${Ap(p,c,f,g)}

  ${y.mainStart()}
    ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${g.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${g.setByOffset("global_idx",f.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:y=>{let m=o?[n,s*r,l*r,u/r**2]:[n,u/r**2,s*r,l*r],v=E.size(m),w=a.dims,x=E.sortBasedOnPerm(w,p);return{outputs:[{dims:m,dataType:y[0].dataType}],dispatchGroup:{x:Math.ceil(v/64)},programUniforms:[{type:12,data:v},...W(w,x)]}},getShaderSource:b}},S_=(e,t)=>{Pp(e.inputs),e.compute(kp(e.inputs[0],t))},O_=e=>ue({blocksize:e.blocksize,mode:e.mode,format:e.format})}),gt,Lr,An,so,xt,Dp,zp,Np,uo,lo,po,Cp,Rp,co,Bp,E_,P_,Gx=I(()=>{"use strict";K(),Z(),xe(),J(),gt=256,Lr=512,An=2*Math.PI,so=e=>{let t=[],n=e;for(let s of[4,2,3,5])for(;n%s===0;)t.push(s),n/=s;return n===1?t:void 0},xt=e=>{let t=e.toPrecision(9);return/[.eE]/.test(t)?t:`${t}.0`},Dp=(e,t,n,s,l)=>{let u=n/e,d=Lr-s,p=r=>`smem[${d}u + base + ${r*t}u]`,o=`  for (var t = local_idx; t < ${u}u; t += ${gt}u) {
`;o+=`    let twiddleIndex = t % ${t}u;
    let angleUnit = f32(twiddleIndex);
`,o+=`    var leg: array<vec2<f32>, 5>;
`;for(let r=0;r<e;r++){let i=`${s}u + t + ${r*u}u`;if(r===0)o+=`    leg[0] = smem[${i}];
`;else{let a=l*An*r/(e*t);o+=`    { let a = ${xt(a)} * angleUnit; leg[${r}] = cmul(smem[${i}], vec2<f32>(cos(a), sin(a))); }
`}}if(o+=`    let base = (t / ${t}u) * ${t*e}u + twiddleIndex;
`,e===2)o+=`    ${p(0)} = leg[0] + leg[1];
    ${p(1)} = leg[0] - leg[1];
`;else if(e===4){let r=l<0?"vec2<f32>(oddDiff.y, -oddDiff.x)":"vec2<f32>(-oddDiff.y, oddDiff.x)";o+=`    let evenSum = leg[0] + leg[2]; let evenDiff = leg[0] - leg[2];
`,o+=`    let oddSum = leg[1] + leg[3]; let oddDiff = leg[1] - leg[3];
`,o+=`    let oddRot = ${r};
`,o+=`    ${p(0)} = evenSum + oddSum;
    ${p(1)} = evenDiff + oddRot;
`,o+=`    ${p(2)} = evenSum - oddSum;
    ${p(3)} = evenDiff - oddRot;
`}else for(let r=0;r<e;r++){let i=["leg[0]"];for(let a=1;a<e;a++){let c=l*An*(a*r)/e,h=xt(Math.cos(c)),f=xt(Math.sin(c));i.push(`vec2<f32>(leg[${a}].x*${h} - leg[${a}].y*${f}, leg[${a}].x*${f} + leg[${a}].y*${h})`)}o+=`    ${p(r)} = ${i.join(" + ")};
`}return`${o}  }
  workgroupBarrier();
`},zp=(e,t,n)=>{let s="",l=1,u=0;for(let d of e)s+=Dp(d,l,t,u,n),l*=d,u=Lr-u;return{code:s,resultOffset:u}},Np=(e,t,n,s,l)=>{let u=e.dims,d=u.length,p=u[d-1],o=u[t],r=n&&s?(o-1)*2:o;l!==void 0&&(r=l);let i=n&&s?1:2,a=s&&!n?Math.floor(r/2)+1:r,c=u.slice();c[t]=a,c[d-1]=i;let h=1;for(let g=t+1;g<d-1;g++)h*=u[g];let f=E.size(u)/p/o;return{dataType:e.dataType,outputDims:c,length:r,signalLength:o,inner:h,batch:f,inputComponents:p,outputComponents:i,outputLength:a,inverse:n,onesided:s}},uo=(e,t)=>[t,e.length,e.inputComponents,e.outputComponents,e.inverse,e.onesided].join(";"),lo=e=>[{type:12,data:e.batch},{type:12,data:e.signalLength},{type:12,data:e.inner},{type:12,data:e.outputLength}],po=(e,t,n)=>e.registerUniform("batch","u32").registerUniform("signalLength","u32").registerUniform("inner","u32").registerUniform("outputLength","u32").declareVariables(t,n),Cp=e=>{let{dataType:t,length:n,inputComponents:s,outputComponents:l,inverse:u,onesided:d}=e,p=Ee(t),o=u?1:-1,r=u?1/n:1,i=so(n),a=c=>{let h=A("x",t,[1]),f=V("y",t,[1]),g=x=>{let $=`inBase + (${x}) * uniforms.inner * ${s}u`,T=`f32(${h.getByOffset($)})`,P=s===2?`f32(${h.getByOffset(`${$} + 1u`)})`:"0.0";return`vec2<f32>(${T}, ${P})`},b;if(u&&d){let x=Math.floor(n/2)+1,$=n%2===0?`select(provided, provided - 1u, provided == ${x}u)`:"provided";b=`
    let provided = min(uniforms.signalLength, ${x}u);
    for (var i = local_idx; i < ${n}u; i += ${gt}u) {
      if (i < provided) { smem[i] = ${g("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();
    for (var k = local_idx + 1u; k < ${$}; k += ${gt}u) {
      let h = smem[k];
      smem[${n}u - k] = vec2<f32>(h.x, -h.y);
    }
    workgroupBarrier();`}else b=`
    let loadCount = min(uniforms.signalLength, ${n}u);
    for (var i = local_idx; i < ${n}u; i += ${gt}u) {
      if (i < loadCount) { smem[i] = ${g("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();`;let{code:y,resultOffset:m}=zp(i,n,o),v=r===1?`smem[${m}u + i]`:`smem[${m}u + i] * ${xt(r)}`,w=l===2?f.setByOffset("off + 1u",`${p}(v.y)`):"";return`
  ${po(c,h,f)}
  var<workgroup> smem: array<vec2<f32>, ${2*Lr}>;
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${c.mainStart(gt)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${s}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${l}u;
    ${b}
${y}    for (var i = local_idx; i < uniforms.outputLength; i += ${gt}u) {
      let v = ${v};
      let off = outBase + i * uniforms.inner * ${l}u;
      ${f.setByOffset("off",`${p}(v.x)`)}
      ${w}
    }
  }`};return{name:"DFT",shaderCache:{hint:uo(e,"fft"),inputDependencies:["type"]},getShaderSource:a,getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:lo(e),dispatchGroup:{x:e.batch}})}},Rp=e=>{let{dataType:t,length:n,inputComponents:s,outputComponents:l,inverse:u,onesided:d}=e,p=Ee(t),o=u?1:-1,r=u?1/n:1,i=a=>{let c=A("x",t,[1]),h=V("y",t,[1]),f=v=>{let w=`inBase + (${v}) * uniforms.inner * ${s}u`,x=`f32(${c.getByOffset(w)})`,$=s===2?`f32(${c.getByOffset(`${w} + 1u`)})`:"0.0";return`vec2<f32>(${x}, ${$})`},g=u&&d?`fn spectrum(inBase: u32, k: u32) -> vec2<f32> {
    let provided = min(uniforms.signalLength, ${Math.floor(n/2)+1}u);
    if (k < provided) { return ${f("k")}; }
    let m = ${n}u - k;
    if (m < provided) {
      let h = ${f("m")};
      return vec2<f32>(h.x, -h.y);
    }
    return vec2<f32>(0.0, 0.0);
  }`:`fn spectrum(inBase: u32, n: u32) -> vec2<f32> {
    if (n < uniforms.signalLength) { return ${f("n")}; }
    return vec2<f32>(0.0, 0.0);
  }`,b=`
      let angle = ${xt(o*An)} * f32(knMod) / ${xt(n)};
      acc += cmul(spectrum(inBase, n), vec2<f32>(cos(angle), sin(angle)));
      knMod += k;
      if (knMod >= ${n}u) { knMod -= ${n}u; }`,y=l===2?h.setByOffset("off + 1u",`${p}(v.y)`):"",m=r===1?"acc":`acc * ${xt(r)}`;return`
  ${po(a,c,h)}
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${g}
  ${a.mainStart(gt)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${s}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${l}u;
    for (var k = local_idx; k < uniforms.outputLength; k += ${gt}u) {
      var acc = vec2<f32>(0.0, 0.0);
      var knMod = 0u;
      for (var n = 0u; n < ${n}u; n++) {${b}
      }
      let v = ${m};
      let off = outBase + k * uniforms.inner * ${l}u;
      ${h.setByOffset("off",`${p}(v.x)`)}
      ${y}
    }
  }`};return{name:"DFT",shaderCache:{hint:uo(e,"direct"),inputDependencies:["type"]},getShaderSource:i,getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:lo(e),dispatchGroup:{x:e.batch}})}},co=e=>{if(!e||e.dataType===0)return;if(E.size(e.dims)!==1)throw new Error("DFT optional scalar inputs must have exactly 1 element.");if(e.dataType===6)return e.getInt32Array()[0];let t=Number(e.getBigInt64Array()[0]);if(!Number.isSafeInteger(t))throw new Error("DFT optional scalar inputs are out of JavaScript safe integer range.");return t},Bp=e=>{if(!e||e.length<1)throw new Error("DFT requires at least 1 input.");let t=e[0].dims;if(t.length<2)throw new Error("DFT input must have at least 2 dimensions.");let n=t[t.length-1];if(n!==1&&n!==2)throw new Error("DFT input's innermost dimension must be 1 (real) or 2 (complex).")},E_=(e,t)=>{Bp(e.inputs);let n=e.inputs[0],s=n.dims.length,l=t.inverse!==0,u=t.onesided!==0,d=co(e.inputs[1]);if(d!==void 0&&d<=0)throw new Error("dft_length must be greater than zero.");let p=E.normalizeAxis(co(e.inputs[2])??t.axis,s);if(p===s-1)throw new Error("DFT axis must refer to a signal dimension, not the innermost (real/imaginary) dimension.");if(l&&u&&n.dims[s-1]!==2)throw new Error("Inverse one-sided DFT (IRFFT) requires complex-valued input (innermost dimension 2).");let o=Np(n,p,l,u,d);if(o.length<=0)throw new Error(`Invalid DFT length: ${o.length}`);let r=o.length<=Lr&&so(o.length)!==void 0?Cp(o):Rp(o);e.compute(r,{inputs:[0]})},P_=e=>ue({axis:e.axis??1,inverse:e.inverse??0,onesided:e.onesided??0})}),kn,Vr,ho,jp,Mp,Fp,Lp,fo,Vp,A_,k_,Hx=I(()=>{"use strict";K(),Z(),xe(),J(),kn="[a-zA-Z]|\\.\\.\\.",Vr="("+kn+")+",ho="^"+Vr+"$",jp="("+Vr+",)*"+Vr,Mp="^"+jp+"$",Fp=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let n=this.symbolToIndices.get(e);n===void 0?n=[t]:n.push(t),this.symbolToIndices.set(e,n)}},Lp=class{constructor(e,t){this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[n,s]=t.includes("->")?t.split("->",2):[t,""];if(!n.match(RegExp(Mp)))throw new Error("Invalid LHS term");if(n.split(",").forEach((l,u)=>{let d=e[u].dims.slice();if(!l.match(RegExp(ho)))throw new Error("Invalid LHS term");let p=this.processTerm(l,!0,d,u);this.lhs.push(p)}),s==="")s+=[...this.symbolToInfo.entries()].filter(([l,u])=>u.count===1||l==="...").map(([l])=>l).join("");else if(!s.match(RegExp(Vr)))throw new Error("Invalid RHS");s.match(RegExp(kn,"g"))?.forEach(l=>{if(l==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let u=this.symbolToInfo.get(l);if(u===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(u.dimValue)}}),this.rhs=this.processTerm(s,!1,this.outputDims)}addSymbol(e,t,n){let s=this.symbolToInfo.get(e);if(s!==void 0){if(s.dimValue!==t&&s.count!==1)throw new Error("Dimension mismatch");s.count++,s.inputIndices.push(n)}else s={count:1,dimValue:t,inputIndices:[n]};this.symbolToInfo.set(e,s)}processTerm(e,t,n,s=-1){let l=n.length,u=!1,d=[],p=0;if(!e.match(RegExp(ho))&&!t&&e!=="")throw new Error("Invalid LHS term");let o=e.match(RegExp(kn,"g")),r=new Fp(s);return o?.forEach((i,a)=>{if(i==="..."){if(u)throw new Error("Only one ellipsis is allowed per input term");u=!0;let c=l-o.length+1;if(c<0)throw new Error("Ellipsis out of bounds");if(d=n.slice(p,p+c),this.hasEllipsis){if(this.ellipsisDims.length!==d.length||this.ellipsisDims.toString()!==d.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=d;else throw new Error("Ellipsis must be specified in the LHS");for(let h=0;h<d.length;h++){let f=String.fromCharCode(48+h);r.addSymbol(f,a+h),this.addSymbol(f,n[p++],s)}}else r.addSymbol(i,a+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(i,n[p++],s)}),r}},fo=e=>e+"_max",Vp=(e,t,n,s)=>{let l=e.map(r=>r.length).map((r,i)=>A(`input${i}`,t,r)),u=E.size(s),d=V("output",t,s.length),p=[...n.symbolToInfo.keys()].filter(r=>!n.rhs.symbolToIndices.has(r)),o=r=>{let i=[],a="var prod = 1.0;",c="var sum = 0.0;",h="sum += prod;",f=[],g=[],b=[],y=[],m=n.symbolToInfo.size===n.rhs.symbolToIndices.size;n.symbolToInfo.forEach((w,x)=>{if(n.rhs.symbolToIndices.has(x)){let $=n.rhs.symbolToIndices.get(x)?.[0];$!==void 0&&n.lhs.forEach((T,P)=>{if(w.inputIndices.includes(P)){let D=T.symbolToIndices.get(x);if(D===void 0)throw new Error("Invalid symbol error");D.forEach(R=>{i.push(`${l[P].indicesSet(`input${P}Indices`,R,d.indicesGet("outputIndices",$))}`)})}})}else n.lhs.forEach(($,T)=>{if(w.inputIndices.includes(T)){let P=$.symbolToIndices.get(x);if(P===void 0)throw new Error("Invalid symbol error");P.forEach(D=>{f.push(`${l[T].indicesSet(`input${T}Indices`,D,`${x}`)}`)}),y.push(`prod *= ${l[T].getByIndices(`input${T}Indices`)};`)}}),g.push(`for(var ${x}: u32 = 0; ${x} < uniforms.${fo(x)}; ${x}++) {`),b.push("}")});let v=m?[...i,`let sum = ${l.map((w,x)=>w.getByIndices(`input${x}Indices`)).join(" * ")};`]:[...i,c,...g,...f,a,...y,h,...b];return`
            ${r.registerUniforms(p.map(w=>({name:`${fo(w)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...l,d)}

            ${r.mainStart()}
            ${r.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${d.offsetToIndices("global_idx")};
            ${l.map((w,x)=>`var input${x}Indices: ${l[x].type.indices};`).join(`
`)}
            ${v.join(`
`)};
            ${d.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:n.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let r=p.filter(a=>n.symbolToInfo.has(a)).map(a=>({type:12,data:n.symbolToInfo.get(a)?.dimValue||0}));r.push({type:12,data:u});let i=e.map((a,c)=>[...W(a)]).reduce((a,c)=>a.concat(c),r);return i.push(...W(s)),{outputs:[{dims:s,dataType:t}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:i}},getShaderSource:o}},A_=(e,t)=>{let n=new Lp(e.inputs,t.equation),s=n.outputDims,l=e.inputs.map((u,d)=>u.dims);e.compute(Vp(l,e.inputs[0].dataType,n,s))},k_=e=>{let t=e.equation.replace(/\s+/g,"");return ue({equation:t})}}),Up,go,qp,Gp,D_,Wx=I(()=>{"use strict";K(),Z(),J(),Up=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,n=Array.from(e[1].getBigInt64Array(),Number),s=n.length<t.length?0:n.length-t.length,l=t.length<n.length?0:t.length-n.length;for(;s<n.length&&l<t.length;++s,++l)if(n[s]!==t[l]&&n[s]!==1&&t[l]!==1)throw new Error("Expand requires shape to be broadcastable to input")},go=(e,t)=>{let n=e.length-t.length,s=[];for(let l=0;l<n;++l)s.push(e[l]);for(let l=0;l<t.length;++l)s.push(t[l]===1?e[l+n]:t[l]);return s},qp=(e,t)=>e.length>t.length?go(e,t):go(t,e),Gp=e=>{let t=e[0].dims,n=Array.from(e[1].getBigInt64Array(),Number),s=qp(t,n),l=e[0].dataType,u=l===9||E.size(t)===1,d=l===9||t.length>0&&t[t.length-1]%4===0?4:1,p=u||s.length>0&&s[s.length-1]%4===0?4:1,o=Math.ceil(E.size(s)/p),r=a=>{let c=A("input",l,t.length,d),h=V("output",l,s.length,p),f;if(l===9){let g=(b,y,m="")=>`
          let outputIndices${y} = ${h.offsetToIndices(`outputOffset + ${y}u`)};
          let offset${y} = ${c.broadcastedIndicesToOffset(`outputIndices${y}`,h)};
          let index${y} = offset${y} / 4u;
          let component${y} = offset${y} % 4u;
          ${b}[${y}] = ${m}(${c.getByOffset(`index${y}`)}[component${y}]);
        `;f=`
        let outputOffset = global_idx * ${p};
        var data = vec4<u32>(0);
        ${g("data",0,"u32")}
        ${g("data",1,"u32")}
        ${g("data",2,"u32")}
        ${g("data",3,"u32")}
        ${h.setByOffset("global_idx","data")}
      }`}else f=`
        let outputIndices = ${h.offsetToIndices(`global_idx * ${p}`)};
        let inputOffset = ${c.broadcastedIndicesToOffset("outputIndices",h)};
        let data = ${h.type.value}(${c.getByOffset(`inputOffset / ${d}`)});
        ${h.setByOffset("global_idx","data")}
      }`;return`
    ${a.registerUniform("vec_size","u32").declareVariables(c,h)}
    ${a.mainStart()}
    ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${f}`},i=[{type:12,data:o},...W(t,s)];return{name:"Expand",shaderCache:{hint:`${s.length};${d}${p}`,inputDependencies:["rank"]},getShaderSource:r,getRunData:()=>({outputs:[{dims:s,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:i})}},D_=e=>{Up(e.inputs),e.compute(Gp(e.inputs),{inputs:[0]})}}),Hp,z_,Kx=I(()=>{"use strict";K(),Z(),J(),cs(),Hp=e=>{let t=e[0].dataType,n=E.size(e[0].dims),s=E.size(e[1].dims),l=s%4===0,u=d=>{let p=A("x",t,[1],4),o=A("bias",t,[1],4),r=V("y",t,[1],4),i=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],a=h=>`
      let bias${h}_offset: u32 = (global_idx * 4 + ${h}) % uniforms.bias_size;
      let bias${h} = ${o.getByOffset(`bias${h}_offset / 4`)}[bias${h}_offset % 4];`,c=l?`
      let bias = ${o.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${a(0)}${a(1)}${a(2)}${a(3)}
      let bias = ${p.type.value}(bias0, bias1, bias2, bias3);`;return`${d.registerUniforms(i).declareVariables(p,o,r)}

    ${ka(Ee(t))}

    ${d.mainStart(Tr)}
      ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${p.getByOffset("global_idx")};
      ${c}
      let x_in = x + bias;
      ${r.setByOffset("global_idx",Da("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${l}`,inputDependencies:["type","type"]},getShaderSource:u,getRunData:d=>({outputs:[{dims:d[0].dims,dataType:d[0].dataType}],programUniforms:[{type:12,data:Math.ceil(n/4)},{type:12,data:s}],dispatchGroup:{x:Math.ceil(n/Tr/4)}})}},z_=e=>{e.inputs.length<2||E.size(e.inputs[1].dims)===0?Jy(e):e.compute(Hp(e.inputs))}}),Wp,Kp,N_,C_,Xx=I(()=>{"use strict";K(),Z(),xe(),J(),Wp=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},Kp=(e,t)=>{let n=e[0].dims,s=e[1].dims,l=n.length,u=E.normalizeAxis(t.axis,l),d=n.slice(0);d.splice(u,1,...s);let p=n[u],o=e[0].dataType===9?4:1,r=Math.ceil(E.size(d)/o),i=[{type:12,data:r},{type:6,data:p},{type:12,data:u},...W(e[0].dims,e[1].dims,d)],a=c=>{let h=A("data",e[0].dataType,e[0].dims.length,o),f=A("inputIndices",e[1].dataType,e[1].dims.length),g=V("output",e[0].dataType,d.length,o),b=m=>{let v=s.length,w=`var indicesIndices${m}  = ${f.type.indices}(0);`;for(let x=0;x<v;x++)w+=`${v>1?`indicesIndices${m}[${x}]`:`indicesIndices${m}`} = ${d.length>1?`outputIndices${m}[uniforms.axis + ${x}]`:`outputIndices${m}`};`;w+=`
          var idx${m} = ${f.getByIndices(`indicesIndices${m}`)};
          if (idx${m} < 0) {
            idx${m} = idx${m} + uniforms.axisDimLimit;
          }
          var dataIndices${m} : ${h.type.indices};
        `;for(let x=0,$=0;x<l;x++)x===u?(w+=`${l>1?`dataIndices${m}[${x}]`:`dataIndices${m}`} = u32(idx${m});`,$+=v):(w+=`${l>1?`dataIndices${m}[${x}]`:`dataIndices${m}`} = ${d.length>1?`outputIndices${m}[${$}]`:`outputIndices${m}`};`,$++);return w},y;if(e[0].dataType===9){let m=(v,w,x="")=>`
          let outputIndices${w} = ${g.offsetToIndices(`outputOffset + ${w}u`)};
          ${b(w)};
          let offset${w} = ${h.indicesToOffset(`dataIndices${w}`)};
          let index${w} = offset${w} / 4u;
          let component${w} = offset${w} % 4u;
          ${v}[${w}] = ${x}(${h.getByOffset(`index${w}`)}[component${w}]);
        `;y=`
        let outputOffset = global_idx * ${o};
        var value = vec4<u32>(0);
        ${m("value",0,"u32")}
        ${m("value",1,"u32")}
        ${m("value",2,"u32")}
        ${m("value",3,"u32")}
        ${g.setByOffset("global_idx","value")}
      `}else y=`
      let outputIndices = ${g.offsetToIndices("global_idx")};
      ${b("")};
      let value = ${h.getByIndices("dataIndices")};
      ${g.setByOffset("global_idx","value")};
      `;return`
      ${c.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(h,f,g)}
      ${c.mainStart()}
        ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${y}
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:d,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(r/64)},programUniforms:i}),getShaderSource:a}},N_=e=>ue({axis:e.axis}),C_=(e,t)=>{let n=e.inputs;Wp(n),e.compute(Kp(e.inputs,t))}}),Xp,R_,B_,Zx=I(()=>{"use strict";K(),Z(),J(),Xp=(e,t,n,s,l,u,d,p,o)=>{let r=[{type:12,data:u},{type:12,data:s},{type:12,data:l},{type:12,data:n},{type:12,data:d},{type:12,data:p},{type:12,data:o}],i=[u];r.push(...W(t.dims,i));let a=c=>{let h=A("indices_data",t.dataType,t.dims.length),f=V("input_slice_offsets_data",12,1,1),g=[h,f],b=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:l.length},{name:"sizes_from_slice_dims_data",type:"u32",length:n.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
  ${c.registerUniforms(b).declareVariables(...g)}
  ${c.mainStart()}
    ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let batch_idx = global_idx / uniforms.num_slices_per_batch;
    let base_offset = batch_idx * uniforms.input_batch_stride;

    let slice_indices_base_offset = global_idx * uniforms.num_slice_dims;
    var relative_slice_offset = 0;
    for (var dim_idx = 0u; dim_idx < uniforms.num_slice_dims; dim_idx ++) {
      var index = i32(indices_data[dim_idx + slice_indices_base_offset].x);
      let input_dim_idx = uniforms.batch_dims + dim_idx;
      if (index < 0) {
        ${l.length===1?"index += i32(uniforms.input_dims);":"index += i32(uniforms.input_dims[input_dim_idx]);"}
      }
      ${n.length===1?"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data);":"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data[dim_idx]);"}
    }

    input_slice_offsets_data[global_idx] =  base_offset + u32(relative_slice_offset);
  }`};return e.compute({name:"computeSliceOffsets",shaderCache:{hint:`${l.length}_${n.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:i,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:r}),getShaderSource:a},{inputs:[t],outputs:[-1]})[0]},R_=(e,t)=>{let n=e.inputs,s=n[0].dims,l=n[0].dataType,u=n[1].dims,d=u[u.length-1],p=E.sizeToDimension(u,u.length-1),o=E.sizeFromDimension(s,t.batchDims+d),r=E.sizeToDimension(s,t.batchDims),i=E.sizeFromDimension(s,t.batchDims),a=p/r,c=new Array(d),h=o;for(let w=0;w<d;++w)c[d-1-w]=h,h*=s[t.batchDims+d-1-w];let f=Xp(e,n[1],c,t.batchDims,s,p,a,i,d),g=t.batchDims+d;if(g>s.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let b=u.slice(0,-1).concat(s.slice(g)),y=E.size(b),m=[{type:12,data:y},{type:12,data:o},...W(n[0].dims,f.dims,b)],v=w=>{let x=A("data",n[0].dataType,n[0].dims.length),$=A("slice_offsets",12,f.dims.length),T=V("output",n[0].dataType,b.length);return`
          ${w.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(x,$,T)}
            ${w.mainStart()}
            ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};e.compute({name:"GatherND",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:b,dataType:l}],dispatchGroup:{x:Math.ceil(y/64)},programUniforms:m}),getShaderSource:v},{inputs:[n[0],f]})},B_=e=>({batchDims:e.batch_dims,cacheKey:""})}),Zp,Jp,j_,M_,Jx=I(()=>{"use strict";K(),Z(),xe(),J(),Zp=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let n=E.normalizeAxis(t.quantizeAxis,e[0].dims.length),s=t.blockSize,l=e[0],u=e[2],d=e.length===4?e[3]:void 0;if(u.dims.length!==l.dims.length||!l.dims.map((p,o)=>o===n?Math.ceil(p/s)===u.dims[o]:p===u.dims[o]).reduce((p,o)=>p&&o,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(d){if(d.dataType!==l.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(d.dims.length!==u.dims.length||!d.dims.map((p,o)=>p===u.dims[o]).reduce((p,o)=>p&&o,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},Jp=(e,t)=>{let n=e[0].dims,s=e[1].dims,l=n.length,u=E.normalizeAxis(t.gatherAxis,l),d=E.normalizeAxis(t.quantizeAxis,l),p=n.slice(0);p.splice(u,1,...s);let o=E.size(p),r=e[2].dataType,i=e[0].dataType===22,a=[{type:12,data:o},{type:12,data:d},{type:12,data:u},{type:12,data:t.blockSize},...W(...e.map((h,f)=>h.dims),p)],c=h=>{let f=A("data",e[0].dataType,e[0].dims.length),g=A("inputIndices",e[1].dataType,e[1].dims.length),b=A("scales",e[2].dataType,e[2].dims.length),y=e.length>3?A("zeroPoint",e[3].dataType,e[3].dims.length):void 0,m=V("output",r,p.length),v=[f,g,b];y&&v.push(y);let w=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${h.registerUniforms(w).declareVariables(...v,m)}
        ${h.mainStart()}
        let output_indices = ${m.offsetToIndices("global_idx")};
        var indices_indices = ${g.type.indices}(0);
        ${s.length>1?`
          for (var i: u32 = 0; i < ${s.length}; i++) {
            let index = ${m.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${g.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${m.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${f.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${m.indicesGet("output_indices","i")};
          ${f.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${g.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${n[u]};
        }
        ${f.indicesSet("data_indices","uniforms.gather_axis","u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${p.length}; i++) {
          let index = ${m.indicesGet("output_indices",`i + ${s.length} - 1`)};
          ${f.indicesSet("data_indices","i","index")};
        }
        let data_offset = ${f.indicesToOffset("data_indices")};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${f.getByOffset("data_offset / 8")};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${i?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_quantized_data));
        let quantized_data = quantized_data_vec[data_index / 2];
        var scale_indices = data_indices;
        let quantize_axis_index = ${b.indicesGet("data_indices","uniforms.quantize_axis")} / uniforms.block_size;
        ${b.indicesSet("scale_indices","uniforms.quantize_axis","quantize_axis_index")};
        var scale = ${b.getByIndices("scale_indices")};
        ${y?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${y.indicesToOffset("zero_point_indices")};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${y.getByOffset("zero_point_offset / 8")};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${i?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:"var zero_point = 0"};
        let dequantized_data = ${Ee(r)}(quantized_data - zero_point) * scale;
        ${m.setByOffset("global_idx","dequantized_data")};
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter((h,f)=>f!==1).map(h=>h.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},(h,f)=>"rank")},getRunData:()=>({outputs:[{dims:p,dataType:r}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:a}),getShaderSource:c}},j_=(e,t)=>{let n=e.inputs;Zp(n,t),e.compute(Jp(e.inputs,t))},M_=e=>ue({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),Qp,Yp,F_,L_,Qx=I(()=>{"use strict";K(),Z(),xe(),J(),Qp=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},Yp=(e,t)=>{let n=e[0].dims,s=e[0].dataType,l=n.length,u=e[1].dims,d=e[1].dataType,p=E.normalizeAxis(t.axis,l),o=n[p],r=u.slice(0),i=E.size(r),a=A("input",s,l),c=A("indicesInput",d,u.length),h=V("output",s,r.length),f=[{type:12,data:i},{type:6,data:o},{type:12,data:p}];return f.push(...W(n,u,r)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:f}),getShaderSource:g=>`
      ${g.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(a,c,h)}
      ${g.mainStart()}
      ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${h.offsetToIndices("global_idx")};

      var idx = ${c.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${a.type.indices}(outputIndices);
      ${a.indicesSet("inputIndices","uniforms.axis","u32(idx)")};
      let value = ${a.getByIndices("inputIndices")};

      ${h.setByOffset("global_idx","value")};
  }`}},F_=e=>ue({axis:e.axis}),L_=(e,t)=>{let n=e.inputs;Qp(n),e.compute(Yp(e.inputs,t))}}),ec,tc,V_,U_,Yx=I(()=>{"use strict";K(),Z(),J(),ec=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},tc=(e,t)=>{let n=e[0].dims.slice(),s=e[1].dims.slice(),[l,u,d]=Bb.getShapeOfGemmResult(n,t.transA,s,t.transB,e.length===3?e[2].dims:void 0),p=[l,u];if(!p)throw new Error("Can't use gemm on the given tensors");let o=16,r=Math.ceil(u/o),i=Math.ceil(l/o),a=!0,c=E.size(p),h=[{type:12,data:a?r:c},{type:12,data:l},{type:12,data:u},{type:12,data:d},{type:1,data:t.alpha},{type:1,data:t.beta}],f=["type","type"];e.length===3&&(h.push(...W(e[2].dims)),f.push("rank")),h.push(...W(p));let g=y=>{let m="";t.transA&&t.transB?m="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?m="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?m="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&(m="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let v=t.alpha===1?"":"value *= uniforms.alpha;",w=A("a",e[0].dataType,e[0].dims),x=A("b",e[1].dataType,e[1].dims),$=w.type.value,T=null,P=[w,x];e.length===3&&(T=A("c",e[2].dataType,e[2].dims.length),P.push(T));let D=V("output",e[0].dataType,p.length);P.push(D);let R=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
  ${y.registerUniforms(R).declareVariables(...P)}

  ${y.mainStart()}
    ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let m = global_idx / uniforms.N;
    let n = global_idx % uniforms.N;

    var value = ${$}(0);
    for (var k: u32 = 0u; k < uniforms.K; k++) {
      ${m}
    }

    ${v}
    ${T!=null?`let cOffset = ${T.broadcastedIndicesToOffset("vec2(m, n)",D)}; value += ${$}(uniforms.beta) * ${T.getByOffset("cOffset")};`:""}
    output[global_idx] = value;
  }`},b=y=>{let m=A("a",e[0].dataType,e[0].dims),v=A("b",e[1].dataType,e[1].dims),w=null,x=[m,v];e.length===3&&(w=A("c",e[2].dataType,e[2].dims.length),x.push(w));let $=V("output",e[0].dataType,p.length);x.push($);let T=[{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}],P="",D="";t.transA&&t.transB?(D=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${m.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${v.type.value}(0);
      }
      `,P="value += tile_a[k][local_id.y] * tile_b[local_id.x][k];"):t.transA&&!t.transB?(D=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${m.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${v.type.value}(0);
      }
      `,P="value += tile_a[k][local_id.y] * tile_b[k][local_id.x];"):!t.transA&&t.transB?(D=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${m.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${v.type.value}(0);
      }
      `,P="value += tile_a[local_id.y][k] * tile_b[local_id.x][k];"):!t.transA&&!t.transB&&(D=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${m.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${v.type.value}(0);
      }
      `,P="value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");let R=t.alpha===1?"":"value *= uniforms.alpha;";return`
  ${y.registerUniforms(T).declareVariables(...x)}
  var<workgroup> tile_a: array<array<${m.type.storage}, ${o}>, ${o}>;
  var<workgroup> tile_b: array<array<${v.type.storage}, ${o}>, ${o}>;
  ${y.mainStart([o,o,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * ${o};
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * ${o};
    let num_tiles = (uniforms.K - 1) / ${o} + 1;
    var k_start = 0u;
    var value = ${$.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${D}
      k_start = k_start + ${o};
      workgroupBarrier();

      for (var k: u32 = 0u; k < ${o}; k++) {
        ${P}
      }
      workgroupBarrier();
    }

    ${R}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${w!=null?`let cOffset = ${w.broadcastedIndicesToOffset("vec2(m, n)",$)}; value += ${$.type.value}(uniforms.beta) * ${w.getByOffset("cOffset")};`:""}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`};return a?{name:"GemmShared",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:f},getRunData:()=>({outputs:[{dims:p,dataType:e[0].dataType}],dispatchGroup:{x:r*i},programUniforms:h}),getShaderSource:b}:{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:f},getRunData:()=>({outputs:[{dims:p,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:h}),getShaderSource:g}},V_=e=>{let t=e.transA,n=e.transB,s=e.alpha,l=e.beta;return{transA:t,transB:n,alpha:s,beta:l,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},U_=(e,t)=>{ec(e.inputs),e.compute(tc(e.inputs,t))}}),lt,mt,Vt,Ut,rc,nc,ic,oc,ac,sc,uc,lc,q_,G_,e2=I(()=>{"use strict";K(),Z(),xe(),J(),[lt,mt,Vt,Ut]=[0,1,2,3],rc=e=>{if(e[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(e[0].dims.length!==e[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw new Error("grid batch size must match input batch size")},nc=`
  fn gs_get_cubic_coeffs(x: f32) -> vec4<f32> {
    let cubic_alpha = -0.75f;
    let x_abs = abs(x);
    var coeffs: vec4<f32>;
    coeffs[0] = (((cubic_alpha * (x_abs + 1) - 5 * cubic_alpha) * (x_abs + 1) + 8 * cubic_alpha) * (x_abs + 1) - 4 * cubic_alpha);
    coeffs[1] = (((cubic_alpha + 2) * x_abs - (cubic_alpha + 3)) * x_abs * x_abs + 1);
    coeffs[2] = (((cubic_alpha + 2) * (1 - x_abs) - (cubic_alpha + 3)) * (1 - x_abs) * (1 - x_abs) + 1);
    coeffs[3] = (((cubic_alpha * (2 - x_abs) - 5 * cubic_alpha) * (2 - x_abs) + 8 * cubic_alpha) * (2 - x_abs) - 4 * cubic_alpha);
    return coeffs;
  }
`,ic=e=>`
  fn gs_bicubic_interpolate(p: mat4x4<${e}>, x: f32, y: f32) -> ${e} {
    var v: vec4<f32>;
    var coeffs = gs_get_cubic_coeffs(x);
    for (var i = 0; i < 4; i++) {
      v[i] = coeffs[0] * p[i][0] + coeffs[1] * p[i][1] + coeffs[2] * p[i][2] + coeffs[3] * p[i][3];
    }
    coeffs = gs_get_cubic_coeffs(y);
    let pixel = ${e}(coeffs[0] * v[0] + coeffs[1] * v[1] + coeffs[2] * v[2] + coeffs[3] * v[3]);
    return pixel;
  }
`,oc=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,ac=e=>`
  ${e.paddingMode==="reflection"?`
      fn gs_reflect(x: i32, x_min: f32, x_max: f32) -> u32 {
        var dx = 0.0;
        var fx = f32(x);
        let range = x_max - x_min;
        if (fx < x_min) {
          dx = x_min - fx;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_min + r;
          } else {
            fx = x_max - r;
          }
        } else if (fx > x_max) {
          dx = fx - x_max;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_max - r;
          } else {
            fx = x_min + r;
          }
        }
        return u32(fx);
      }`:""}
`,sc=(e,t,n)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${lt}] = batch;
     indices[${mt}] = channel;`+(()=>{switch(n.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${Vt}] = u32(r);
            indices[${Ut}] = u32(c);
          } else {
            return ${t}(0);
          }
        `;case"border":return`
          indices[${Vt}] = u32(clamp(r, 0, H - 1));
          indices[${Ut}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${Vt}] = gs_reflect(r, border[1], border[3]);
          indices[${Ut}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${n.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices("indices")};
  }
`,uc=(e,t,n)=>(()=>{switch(n.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${lt}], indices[${mt}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${lt}], indices[${mt}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${lt}], indices[${mt}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${lt}], indices[${mt}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${lt}], indices[${mt}], border);

          let dx2 = ${t}(f32(x2) - x);
          let dx1 = ${t}(x - f32(x1));
          let dy2 = ${t}(f32(y2) - y);
          let dy1 = ${t}(y - f32(y1));
          let result = dy2 * (dx2 * p11 + dx1 * p12) + dy1 * (dx2 * p21 + dx1 * p22);
        `;case"bicubic":return`
          let x0 = i32(floor(x)) - 1;
          let y0 = i32(floor(y)) - 1;
          var p: mat4x4<${t}>;
          for (var h = 0; h < 4; h++) {
            for (var w = 0; w < 4; w++) {
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${lt}], indices[${mt}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${n.mode} is not supported`)}})()+`${e.setByOffset("global_idx","result")}`,lc=(e,t)=>{let n=A("x",e[0].dataType,e[0].dims.length),s=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],l=A("grid",e[1].dataType,s.length,2),u=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format==="NHWC"&&(u=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[lt,mt,Vt,Ut]=[0,3,1,2]);let d=V("output",e[0].dataType,u.length),p=n.type.value,o=E.size(u),r=[{type:12,data:o},...W(e[0].dims,s,u)],i=a=>`
  ${a.registerUniform("output_size","u32").declareVariables(n,l,d)}
  ${nc}
  ${ic(p)}
  ${oc(t)}
  ${ac(t)}
  ${sc(n,p,t)}

  ${a.mainStart()}
    ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${Vt}]);
      let W_in = i32(uniforms.x_shape[${Ut}]);

      ${t.alignCorners===0?`
      let x_min = -0.5;
      let x_max = f32(W_in) - 0.5;
      let y_min = -0.5;
      let y_max = f32(H_in) - 0.5;
      `:`
      let x_min = 0.0;
      let x_max = f32(W_in) - 1.0;
      let y_min = 0.0;
      let y_max = f32(H_in) - 1.0;
      `};
      let border = vec4<f32>(x_min, y_min, x_max, y_max);

      let indices = ${d.offsetToIndices("global_idx")};
      var grid_indices = vec3<u32>(indices[${lt}], indices[${Vt}], indices[${Ut}]);
      let nxy = ${l.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${uc(d,p,t)}
  }`;return{name:"GridSample",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:["type","type"]},getRunData:a=>{let c=E.size(u);return{outputs:[{dims:u,dataType:a[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:r}},getShaderSource:i}},q_=(e,t)=>{rc(e.inputs),e.compute(lc(e.inputs,t))},G_=e=>ue({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),Re,dc,H_,mo,pc,en,W_,K_=I(()=>{"use strict";K(),Z(),xe(),us(),ps(),J(),jt(),Re=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,dc=(e,t)=>{let n=e[0],s=Re(e,1),l=Re(e,2),u=Re(e,3),d=Re(e,4),p=Re(e,5),o=Re(e,6),r=Re(e,7);if(n.dims.length!==3&&n.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let i=n.dims[0],a=n.dims[1],c=n.dims.length===3?n.dims[2]:t.numHeads*n.dims[4],h=a,f=0,g=0,b=Math.floor(c/t.numHeads);if(o&&r&&E.size(o.dims)&&E.size(r.dims)){if(o.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(o.dims[0]!==i||o.dims[1]!==t.numHeads||o.dims[3]!==b)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(r.dims[0]!==i||r.dims[1]!==t.numHeads||r.dims[3]!==b)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(o.dims[2]!==r.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(r.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');f=o.dims[2],g=o.dims[2]}else if(o&&E.size(o.dims)||r&&E.size(r.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let y;if(s&&E.size(s.dims)>0){if(n.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(s.dims.length<3||s.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(n.dims[0]!==s.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(s.dims.length===3){if(s.dims[2]!==n.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');y=2,h=s.dims[1]}else if(s.dims.length===5){if(s.dims[2]!==t.numHeads||s.dims[3]!==2||s.dims[4]!==b)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(l)throw new Error('Expect "value" be none when "key" has packed kv format.');y=5,h=s.dims[1]}else{if(s.dims[1]!==t.numHeads||s.dims[3]!==b)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');y=0,h=s.dims[2]}}else{if(n.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(n.dims[2]!==t.numHeads||n.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');y=3}if(u&&E.size(u.dims)>0){if(u.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(s&&s.dims.length===5&&s.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let m=f+h,v=0;if(d&&E.size(d.dims)>0){v=8;let T=d.dims;throw T.length===1?T[0]===i?v=1:T[0]===3*i+2&&(v=3):T.length===2&&T[0]===i&&T[1]===m&&(v=5),v===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let w=!1,x=c;if(l&&E.size(l.dims)>0){if(l.dims.length!==3&&l.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(n.dims[0]!==l.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(l.dims.length===3){if(h!==l.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');x=l.dims[2]}else{if(h!==l.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');x=l.dims[1]*l.dims[3],w=!0}}let $=!1;if(d&&E.size(d.dims)>0)throw new Error("Key padding mask is not supported");if(p&&E.size(p.dims)>0){if(p.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(p.dims[0]!==i||p.dims[1]!==t.numHeads||p.dims[2]!==a||p.dims[3]!==m)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:i,sequenceLength:a,pastSequenceLength:f,kvSequenceLength:h,totalSequenceLength:m,maxSequenceLength:g,inputHiddenSize:0,hiddenSize:c,vHiddenSize:x,headSize:b,vHeadSize:Math.floor(x/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:v,scale:t.scale,broadcastResPosBias:$,passPastInKv:w,qkvFormat:y}},H_=e=>ue({...e}),mo=ue({perm:[0,2,1,3]}),pc=(e,t,n,s,l,u,d)=>{let p=[s,l,u],o=E.size(p),r=[{type:12,data:o},{type:12,data:d},{type:12,data:u}],i=a=>{let c=V("qkv_with_bias",t.dataType,p),h=A("qkv",t.dataType,p),f=A("bias",n.dataType,p),g=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${a.registerUniforms(g).declareVariables(h,f,c)}
  ${a.mainStart()}
    ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:p,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:r}),getShaderSource:i},{inputs:[t,n],outputs:[-1]})[0]},en=(e,t,n,s,l,u,d,p)=>{let o=u;if(d&&E.size(d.dims)>0){if(s===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return o=pc(e,u,d,t,s,n*l,p),o=o.reshape([t,s,n,l]),n===1||s===1?o:e.compute(qe(o,mo.perm),{inputs:[o],outputs:[-1]})[0]}else return u.dims.length===3&&(o=u.reshape([t,s,n,l])),n===1||s===1?o:e.compute(qe(o,mo.perm),{inputs:[o],outputs:[-1]})[0]},W_=(e,t)=>{let n=dc(e.inputs,t),s=e.inputs[0],l=Re(e.inputs,1),u=Re(e.inputs,2),d=Re(e.inputs,3),p=Re(e.inputs,4),o=Re(e.inputs,5),r=Re(e.inputs,6),i=Re(e.inputs,7);if(s.dims.length===5)throw new Error("Packed QKV is not implemented");if(l?.dims.length===5)throw new Error("Packed KV is not implemented");let a=l&&u&&l.dims.length===4&&u.dims.length===4,c=en(e,n.batchSize,n.numHeads,n.sequenceLength,n.headSize,s,d,0);if(a)return pn(e,c,l,u,p,void 0,r,i,o,n);if(!l||!u)throw new Error("key and value must be provided");let h=en(e,n.batchSize,n.numHeads,n.kvSequenceLength,n.headSize,l,d,n.hiddenSize),f=en(e,n.batchSize,n.numHeads,n.kvSequenceLength,n.vHeadSize,u,d,2*n.hiddenSize);pn(e,c,h,f,p,void 0,r,i,o,n)}}),cc,hc,fc,gc,Ba,X_,Z_,J_=I(()=>{"use strict";K(),Z(),xe(),J(),cc=e=>{if(!e||e.length<1)throw new Error("too few inputs")},hc=(e,t)=>{let n=[],s=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(l=>n.push(Number(l))),s=n.length),ue({numOutputs:s,axis:t.axis,splitSizes:n})},fc=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${q("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,gc=e=>{let t=e.length,n=[];for(let s=0;s<t;++s){let l=e[s].setByIndices("indices","input[global_idx]");t===1?n.push(l):s===0?n.push(`if (output_number == ${s}u) { ${l} }`):s===t-1?n.push(`else { ${l} }`):n.push(`else if (output_number == ${s}) { ${l} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${n.join(`
`)}
      }`},Ba=(e,t)=>{let n=e[0].dims,s=E.size(n),l=e[0].dataType,u=E.normalizeAxis(t.axis,n.length),d=new Array(t.numOutputs),p=A("input",l,n.length),o=new Array(t.numOutputs),r=[],i=[],a=0,c=[{type:12,data:s}];for(let f=0;f<t.numOutputs;f++){a+=t.splitSizes[f],o[f]=a;let g=n.slice();g[u]=t.splitSizes[f],i.push(g),d[f]=V(`output${f}`,l,g.length),r.push({dims:i[f],dataType:e[0].dataType})}c.push({type:12,data:o},...W(n,...i));let h=f=>`
  ${f.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",o.length).declareVariables(p,...d)}
  ${fc(o.length)}
  ${gc(d)}

  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${p.offsetToIndices("global_idx")};
    var index = ${p.indicesGet("indices",u)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${q("uniforms.size_in_split_axis","output_number - 1u",o.length)};
      ${p.indicesSet("indices",u,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:h,getRunData:()=>({outputs:r,dispatchGroup:{x:Math.ceil(s/64)},programUniforms:c})}},X_=(e,t)=>{cc(e.inputs);let n=e.inputs.length===1?t:hc(e.inputs,t);e.compute(Ba(e.inputs,n),{inputs:[0]})},Z_=e=>{let t=e.axis,n=e.splitSizes,s=e.numOutputs<0?n.length:e.numOutputs;if(s!==n.length)throw new Error("numOutputs and splitSizes length must be equal");return ue({axis:t,numOutputs:s,splitSizes:n})}}),mc,Wn,Q_,Y_=I(()=>{"use strict";K(),Z(),xe(),J(),mc=(e,t)=>{let[n,s,l,u]=e,{numHeads:d,rotaryEmbeddingDim:p}=t;if(n.dims.length!==3&&n.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${n.dims.length}`);if(!E.areEqual(s.dims,[])&&!E.areEqual(s.dims,[1])&&s.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${s.dims.length}`);if(l.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${l.dims.length}`);if(u.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${u.dims.length}`);if(!E.areEqual(l.dims,u.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(p>0&&d===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let o=n.dims[0],r=n.dims[n.dims.length-2],i=l.dims[0],a=E.sizeFromDimension(n.dims,1)/r,c=p===0?l.dims[1]*2:a/d;if(p>c)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(s.dims.length===2){if(o!==s.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${s.dims[0]}`);if(r!==s.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${s.dims[1]}`)}if(r>i)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported");if(c/2!==l.dims[1]&&p/2!==l.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${l.dims[1]}`)},Wn=(e,t)=>{let{interleaved:n,numHeads:s,rotaryEmbeddingDim:l,scale:u}=t,d=e[0].dims[0],p=E.sizeFromDimension(e[0].dims,1),o=e[0].dims[e[0].dims.length-2],r=p/o,i=e[2].dims[1],a=l===0?i*2:r/s,c=new Array(d,o,r/a,a-i),h=E.computeStrides(c),f=[{type:1,data:u},{type:12,data:c},{type:12,data:h},...e[0].dims.length===3?new Array({type:12,data:[p,r,a,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[p,a,o*a,1]}):[],...W(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],g=b=>{let y=A("input",e[0].dataType,e[0].dims.length),m=A("position_ids",e[1].dataType,e[1].dims.length),v=A("cos_cache",e[2].dataType,e[2].dims.length),w=A("sin_cache",e[3].dataType,e[3].dims.length),x=V("output",e[0].dataType,e[0].dims.length);return b.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:c.length},{name:"global_strides",type:"u32",length:h.length},{name:"input_output_strides",type:"u32",length:h.length}]),`
        ${b.declareVariables(y,m,v,w,x)}

        ${b.mainStart(Tr)}
          let half_rotary_emb_dim = uniforms.${v.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${b.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${m.broadcastedIndicesToOffset("bsnh.xy",V("",m.type.tensor,2))};
            let position_id =
                u32(${m.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${n});
            let j = i + select(half_rotary_emb_dim, 1, ${n});
            let re = ${y.getByOffset("i")} * ${v.get("position_id","bsnh[3]")} -
                ${y.getByOffset("j")} * ${w.get("position_id","bsnh[3]")};
            ${x.setByOffset("i","re")}
            let im = ${y.getByOffset("i")} * ${w.get("position_id","bsnh[3]")} +
                ${y.getByOffset("j")} * ${v.get("position_id","bsnh[3]")};
            ${x.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${x.setByOffset("k",y.getByOffset("k"))}
          }
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:ue({interleaved:n}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:g,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(E.size(c)/Tr)},programUniforms:f})}},Q_=(e,t)=>{mc(e.inputs,t),e.compute(Wn(e.inputs,t))}}),bc,yc,bo,_c,e0,t2=I(()=>{"use strict";xe(),K(),ps(),K_(),J_(),jt(),Y_(),J(),bc=(e,t)=>{if(t.doRotary&&e.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let n=e[0],s=e[1],l=e[2],u=e[3],d=e[4];if(t.doRotary!==0&&e.length<=7)throw new Error("cos_cast and sin_cache are expected if do_rotary attribute is non-zero");if(t.localWindowSize!==-1)throw new Error("Local attention is not supported");if(t.softcap!==0)throw new Error("Softcap is not supported");if(t.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(t.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(n.dims.length!==3&&n.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let p=!1,o=n.dims[0],r=n.dims[1],i=n.dims.length===3?p?n.dims[2]/3:n.dims[2]:t.numHeads*n.dims[4],a=r,c=0,h=!s||s.dims.length===0,f=Math.floor(h?i/(t.numHeads+2*t.kvNumHeads):i/t.numHeads);h&&(i=f*t.numHeads);let g=u&&u.dims.length!==0,b=d&&d.dims.length!==0;if(g&&u.dims.length===4&&u.dims[0]===o&&u.dims[1]!==t.kvNumHeads&&u.dims[2]===t.kvNumHeads&&u.dims[3]===f)throw new Error("BSNH pastKey/pastValue is not supported");if(g&&b){if(u.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(d.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');c=u.dims[2]}else if(g||b)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let y=1;if(s&&s.dims.length>0){if(n.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(s.dims.length<3||s.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(n.dims[0]!==s.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(s.dims.length===3){if(n.dims[2]%s.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');a=s.dims[1]}else if(s.dims.length===5){if(s.dims[2]!==t.numHeads||s.dims[3]!==2||s.dims[4]!==f)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(l)throw new Error('Expect "value" be none when "key" has packed kv format.');a=s.dims[1]}else{if(s.dims[1]!==t.numHeads||s.dims[3]!==f)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');a=s.dims[2]}}else{if(n.dims.length!==3&&n.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(n.dims.length===5&&(n.dims[2]!==t.numHeads||n.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');y=3}let m=0,v=!1,w=t.kvNumHeads?f*t.kvNumHeads:i;if(l&&l.dims.length>0){if(l.dims.length!==3&&l.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(n.dims[0]!==l.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(l.dims.length===3){if(a!==l.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');w=l.dims[2]}else{if(a!==l.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');w=l.dims[1]*l.dims[3],v=!0}}let x=e.length>4?e[5]:void 0;if(x){if(x.dims.length===0)throw new Error("seqlens_k must be at least 1D, got scalar.");let $=x.dims.reduce((T,P)=>T*P,1);if($!==o)throw new Error(`seqlens_k must have batch_size (${o}) elements, got ${$}.`);for(let T=0;T<x.dims.length;T++)if(x.dims[T]!==1&&x.dims[T]!==o)throw new Error(`seqlens_k has unexpected shape. Each dimension must be 1 or batch_size (${o}), got dims[${T}] = ${x.dims[T]}.`)}return{batchSize:o,sequenceLength:r,pastSequenceLength:c,kvSequenceLength:a,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:i,vHiddenSize:w,headSize:f,vHeadSize:Math.floor(w/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:m,scale:t.scale,broadcastResPosBias:!1,passPastInKv:v,qkvFormat:y}},yc=ue({perm:[0,2,1,3]}),bo=(e,t,n)=>{let s=t,l=n.kvNumHeads;return t.dims.length===3&&n.kvSequenceLength!==0&&(s=t.reshape([n.batchSize,n.kvSequenceLength,l,n.headSize]),s=e.compute(qe(s,yc.perm),{inputs:[s],outputs:[-1]})[0]),s},_c=(e,t,n,s)=>{let l=7,u=["type","type"],d=[e*t],p=e*t,o=[{type:12,data:p},{type:12,data:t},{type:12,data:e}],r=i=>{let a=A("seq_lens",n.dataType,n.dims),c=A("total_seq_lens",s.dataType,s.dims),h=V("pos_ids",l,d),f=[{name:"output_size",type:"u32"},{name:"sequence_length",type:"u32"},{name:"batch_size",type:"u32"}];return`
  ${i.registerUniforms(f).declareVariables(a,c,h)}
  ${i.mainStart()}
    ${i.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let total_sequence_length = u32(${c.getByOffset("0")});
    let is_subsequent_prompt = uniforms.sequence_length > 1 && uniforms.sequence_length != total_sequence_length;
    let is_first_prompt = !is_subsequent_prompt && uniforms.sequence_length == total_sequence_length;
    let batch_idx = global_idx / uniforms.sequence_length;
    let sequence_idx = i32(global_idx % uniforms.sequence_length);
    var pos_id: i32 = 0;
    let seqlen = ${a.getByOffset("batch_idx")};
    let total_seqlen = seqlen + 1;
    if (is_first_prompt) {
      if (sequence_idx < total_seqlen) {
        pos_id = sequence_idx;
      } else {
        pos_id = 1;
      }
      ${h.setByOffset("global_idx","pos_id")}
    } else if (is_subsequent_prompt) {
      let past_seqlen = total_seqlen - i32(uniforms.sequence_length);
      if (past_seqlen + sequence_idx < total_seqlen) {
        pos_id = past_seqlen + sequence_idx;
      } else {
        pos_id = 1;
      }
      ${h.setByOffset("global_idx","pos_id")}
    } else if (global_idx < uniforms.batch_size) {
      ${h.setByOffset("global_idx","seqlen")}
    };
  }
  `};return{name:"GeneratePositionIds",shaderCache:{hint:`${e};${t}`,inputDependencies:u},getRunData:()=>({outputs:[{dims:d,dataType:l}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:o}),getShaderSource:r}},e0=(e,t)=>{if(e.inputs.length>14&&e.inputs[14]||e.inputs.length>15&&e.inputs[15])throw new Error("GroupQueryAttention (JSEP): q_norm_weight / k_norm_weight inputs are not supported. The per-head Q/K RMS normalization prologue is implemented only on the CUDA and native WebGPU EPs.");let n=bc(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(e.inputs[1]?.dims.length===5)throw new Error("Packed KV is not implemented");let s=e.inputs[0],l=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,u=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,d=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,p=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,o=e.inputs.length>4?e.inputs[5]:void 0,r=e.inputs.length>5?e.inputs[6]:void 0,i=n.kvNumHeads?n.kvNumHeads:n.numHeads,a=ue({axis:2,numOutputs:3,splitSizes:[n.numHeads*n.headSize,i*n.headSize,i*n.headSize]}),[c,h,f]=!l&&!u?e.compute(Ba([s],a),{inputs:[s],outputs:[-1,-1,-1]}):[s,l,u],g,b;if(t.doRotary){let w=e.compute(_c(n.batchSize,n.sequenceLength,o,r),{inputs:[o,r],outputs:[-1]})[0],x=e.inputs[7],$=e.inputs[8],T=ue({interleaved:t.rotaryInterleaved!==0,numHeads:n.numHeads,rotaryEmbeddingDim:0,scale:t.scale}),P=[c,w,x,$],D=[-1];g=e.compute(Wn(P,T),{inputs:P,outputs:D})[0],P.splice(0,1,h);let R=ue({interleaved:t.rotaryInterleaved!==0,numHeads:n.kvNumHeads,rotaryEmbeddingDim:0,scale:t.scale});b=e.compute(Wn(P,R),{inputs:P,outputs:D})[0]}let y=en(e,n.batchSize,n.numHeads,n.sequenceLength,n.headSize,t.doRotary?g:c,void 0,0),m=bo(e,t.doRotary?b:h,n),v=bo(e,f,n);pn(e,y,m,v,void 0,void 0,d,p,void 0,n,o,r)}}),yo,vc,wc,t0,r2=I(()=>{"use strict";K(),Z(),jt(),J(),yo=(e,t,n,s,l,u,d,p)=>{let o=we(u),r=o===1?"f32":`vec${o}f`,i=o===1?"vec2f":`mat2x${o}f`,a=l*d,c=64;a===1&&(c=256);let h=[l,d,u/o],f=[l,d,2],g=["rank","type","type"],b=[];b.push(...W(h,f));let y=m=>{let v=A("x",t.dataType,3,o),w=A("scale",n.dataType,n.dims),x=A("bias",s.dataType,s.dims),$=V("output",1,3,2),T=[v,w,x,$];return`
  var<workgroup> workgroup_shared : array<${i}, ${c}>;
  const workgroup_size = ${c}u;
  ${m.declareVariables(...T)}
  ${m.mainStart(c)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${r}(0);
    var squared_sum = ${r}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${r}(${v.get("batch","channel","h")});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${i}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${Rt("workgroup_shared[0][0]",o)} / f32(hight * ${o});
      let squared_sum_final = ${Rt("workgroup_shared[0][1]",o)} / f32(hight * ${o});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${p}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${o};${p};${c}`,inputDependencies:g},getRunData:()=>({outputs:[{dims:f,dataType:1}],dispatchGroup:{x:a},programUniforms:b}),getShaderSource:y},{inputs:[t,n,s],outputs:[-1]})[0]},vc=(e,t,n)=>{let s=t[0].dims,l=s,u=2,d=s[0],p=s[1],o=E.sizeFromDimension(s,u),r=we(o),i=E.size(l)/r,a=yo(e,t[0],t[1],t[2],d,o,p,n.epsilon),c=[d,p,o/r],h=[d,p],f=["type","none"],g=b=>{let y=A("x",t[0].dataType,c.length,r),m=A("scale_shift",1,h.length,2),v=V("output",t[0].dataType,c.length,r),w=[y,m,v];return`
  ${b.registerUniform("output_size","u32").declareVariables(...w)}
  ${b.mainStart()}
  ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${v.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${m.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${y.getByOffset("global_idx")} * ${v.type.value}(scale_shift.x) + ${v.type.value}(scale_shift.y);
      ${v.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${r}`,inputDependencies:f},getRunData:()=>({outputs:[{dims:l,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:[{type:12,data:i},...W(c,h,c)]}),getShaderSource:g},{inputs:[t[0],a]})},wc=(e,t,n)=>{let s=t[0].dims,l=s,u=s[0],d=s[s.length-1],p=E.sizeFromDimension(s,1)/d,o=we(d),r=E.size(l)/o,i=[{type:12,data:p},{type:12,data:Math.floor(d/o)}],a=["type","type"],c=!1,h=[0,s.length-1];for(let y=0;y<s.length-2;y++)c=c||s[y+1]!==1,h.push(y+1);c=c&&s[s.length-1]!==1;let f=c?e.compute(qe(e.inputs[0],h),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:s.length},(y,m)=>s[h[m]])),g=yo(e,f,t[1],t[2],u,p,d,n.epsilon),b=y=>{let m=Pe(t[0].dataType),v=o===1?"vec2f":`mat${o}x2f`,w=T=>{let P=T===0?"x":"y",D=o===1?"f32":`vec${o}f`;switch(o){case 1:return`${m}(${D}(scale.${P}))`;case 2:return`vec2<${m}>(${D}(scale[0].${P}, scale[1].${P}))`;case 4:return`vec4<${m}>(${D}(scale[0].${P}, scale[1].${P}, scale[2].${P}, scale[3].${P}))`;default:throw new Error(`Not supported compoents ${o}`)}},x=A("input",t[0].dataType,t[0].dims,o),$=V("output",t[0].dataType,l,o);return`
  @group(0) @binding(0) var<storage, read> input : array<${x.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${v}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${$.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${y.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${w(0)}, ${w(1)});
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${o}`,inputDependencies:a},getRunData:()=>({outputs:[{dims:l,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(r/64)},programUniforms:i}),getShaderSource:b},{inputs:[t[0],g]})},t0=(e,t)=>{t.format==="NHWC"?wc(e,e.inputs,t):vc(e,e.inputs,t)}}),xc,$c,r0,n2=I(()=>{"use strict";K(),Z(),J(),xc=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},$c=(e,t,n)=>{let s=t.simplified,l=e[0].dims,u=e[1],d=!s&&e[2],p=l,o=E.normalizeAxis(t.axis,l.length),r=E.sizeToDimension(l,o),i=E.sizeFromDimension(l,o),a=E.size(u.dims),c=d?E.size(d.dims):0;if(a!==i||d&&c!==i)throw new Error(`Size of X.shape()[axis:] == ${i}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${a} and bias size of ${c}`);let h=[];for(let x=0;x<l.length;++x)x<o?h.push(l[x]):h.push(1);let f=we(i),g=["type","type"],b=[{type:12,data:r},{type:1,data:i},{type:12,data:Math.floor(i/f)},{type:1,data:t.epsilon}];d&&g.push("type");let y=n>1,m=n>2,v=x=>{let $=Pe(e[0].dataType),T=[A("x",e[0].dataType,e[0].dims,f),A("scale",u.dataType,u.dims,f)];d&&T.push(A("bias",d.dataType,d.dims,f)),T.push(V("output",e[0].dataType,p,f)),y&&T.push(V("mean_data_output",1,h)),m&&T.push(V("inv_std_output",1,h));let P=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${x.registerUniforms(P).declareVariables(...T)}
  ${x.mainStart()}
    ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${Ea("f32",f)};
    var mean_square_vector = ${Ea("f32",f)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${wr($,f,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${Rt("mean_vector",f)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${Rt("mean_square_vector",f)} / uniforms.norm_size ${s?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${wr($,f,"x[j + offset]")};
      let f32scale = ${wr($,f,"scale[j]")};
      output[j + offset] = ${T[0].type.value}((f32input ${s?"":"- mean"}) * inv_std_dev * f32scale
        ${d?`+ ${wr($,f,"bias[j]")}`:""}
      );
    }

    ${y?"mean_data_output[global_idx] = mean":""};
    ${m?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},w=[{dims:p,dataType:e[0].dataType}];return y&&w.push({dims:h,dataType:1}),m&&w.push({dims:h,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${f};${n};${s}`,inputDependencies:g},getRunData:()=>({outputs:w,dispatchGroup:{x:Math.ceil(r/64)},programUniforms:b}),getShaderSource:v}},r0=(e,t)=>{xc(e.inputs),e.compute($c(e.inputs,t,e.outputCount))}}),Tc,n0,i2=I(()=>{"use strict";Z(),ms(),bs(),Tc=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},n0=e=>{Tc(e.inputs);let t=$r.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let n=t[t.length-1],s=e.inputs[0].dims[e.inputs[0].dims.length-1];if(n<8&&s<8)e.compute(gs(e.inputs,{activation:""},t));else{let l=t[t.length-2],u=E.size(e.inputs[0].dims.slice(0,-2)),d=E.size(e.inputs[1].dims.slice(0,-2));if(u!==1&&l===1&&d===1){let p=e.inputs[0].reshape([1,u,s]),o=e.inputs[1].reshape([1,s,n]),r=[1,u,n],i=[p,o];e.compute(Hn(i,{activation:""},t,r),{inputs:i})}else e.compute(Hn(e.inputs,{activation:""},t))}}}),Ic,Sc,Oc,i0,o0,o2=I(()=>{"use strict";K(),Z(),xe(),J(),Ic=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let n=e[0],s=n.dims.length;if(n.dims[s-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let l=Math.floor((t.k+t.blockSize-1)/t.blockSize),u=t.blockSize/8*t.bits,d=e[1];if(!E.areEqual(d.dims,[t.n,l,u]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let p=e[2].dims;if(E.size(p)!==t.n*l)throw new Error("scales input size error.");if(e.length===4){let o=e[3].dims,r=t.n*(t.bits===8?l:Math.floor((l*t.bits+7)/8));if(E.size(o)!==r)throw new Error("zeroPoints input size error.")}},Sc=(e,t)=>{let n=e[0].dims,s=n.length,l=n[s-2],u=t.k,d=t.n,p=n.slice(0,s-2),o=E.size(p),r=e[1].dims[2]/4,i=e[0].dataType,a=we(t.k),c=we(r),h=we(d),f=p.concat([l,d]),g=l>1&&d/h%2===0?2:1,b=E.size(f)/h/g,y=64,m=[],v=[o,l,u/a],w=E.convertShape(e[1].dims).slice();w.splice(-1,1,r/c),m.push(...W(v)),m.push(...W(w)),m.push(...W(e[2].dims)),e.length===4&&m.push(...W(E.convertShape(e[3].dims)));let x=[o,l,d/h];m.push(...W(x));let $=T=>{let P=v.length,D=A("a",e[0].dataType,P,a),R=A("b",12,w.length,c),X=A("scales",e[2].dataType,e[2].dims.length),j=[D,R,X],S=e.length===4?A("zero_points",12,e[3].dims.length):void 0;S&&j.push(S);let ne=x.length,_=V("output",e[0].dataType,ne,h),O=Pe(e[0].dataType),N=(()=>{switch(a){case 1:return`array<${O}, 8>`;case 2:return`mat4x2<${O}>`;case 4:return`mat2x4<${O}>`;default:throw new Error(`${a}-component is not supported.`)}})(),L=Math.floor(32/t.bits),M=Math.floor(L/8),G=()=>{let B="";for(let C=0;C<M;C++){let ge=C*t.bits*4,de=ge+t.bits;B+=`
          // reuse a data (pass ${C})
            var input_offset${C>0?C:""} = ${C===0?D.indicesToOffset(`${D.type.indices}(batch, row, word_offset)`):"input_offset"};
            var a_data${C>0?C:""}: ${N};
            for (var j${C>0?C:""}: u32 = 0; j${C>0?C:""} < ${8/a}; j${C>0?C:""}++) {
              a_data${C>0?C:""}[j${C>0?C:""}] = ${D.getByOffset(`input_offset${C>0?C:""}`)};
              input_offset${C>0?C:""}++;
            }
          `;for(let oe=0;oe<h*g;oe++)B+=`
            b_value = ${c===1?`b${oe}_data`:`b${oe}_data[i]`};
            ${t.bits===2?`{
              let half_word = b_value >> ${C*16}u;
              let byte_lo = half_word & 0xFFu;
              let byte_hi = (half_word >> 8u) & 0xFFu;
              let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
              b_value_lower = unpack4xU8(spread_word & b_mask);
              b_value_upper = unpack4xU8((spread_word >> 2u) & b_mask);
            }`:`b_value_lower = unpack4xU8((b_value >> ${ge}u) & b_mask);
            b_value_upper = unpack4xU8((b_value >> ${de}u) & b_mask);`}
            b_quantized_values = ${N}(${Array.from({length:4},(Oe,be)=>`${O}(b_value_lower[${be}]), ${O}(b_value_upper[${be}])`).join(", ")});
            b_dequantized_values = ${a===1?`${N}(${Array.from({length:8},(Oe,be)=>`(b_quantized_values[${be}] - ${S?`zero_point${oe}`:"zero_point"}) * scale${oe}`).join(", ")});`:`(b_quantized_values - ${N}(${Array(8).fill(`${S?`zero_point${oe}`:"zero_point"}`).join(",")})) * scale${oe};`};
            workgroup_shared[local_id.x * ${g} + ${Math.floor(oe/h)}]${h>1?`[${oe%h}]`:""} += ${Array.from({length:8/a},(Oe,be)=>`${a===1?`a_data${C>0?C:""}[${be}] * b_dequantized_values[${be}]`:`dot(a_data${C>0?C:""}[${be}], b_dequantized_values[${be}])`}`).join(" + ")};
          `}return B},k=()=>{let B=`
            var col_index = col * ${h};
            ${S?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/t.bits)}u;
            let zero_point_bytes_per_col = (nBlocksPerCol + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is ${Math.pow(2,t.bits-1)} for unsigned ${t.bits}-bit quantization.
            let zero_point = ${O}(${Math.pow(2,t.bits-1).toFixed(1)});`}
            `;for(let C=0;C<h*g;C++)B+=`
            let scale${C} = ${X.getByOffset("col_index * nBlocksPerCol + block")};
            ${S?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            zero_point_word = ${S.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${C} = ${O}((zero_point_word) & ${t.bits===2?"0x3u":"0xFu"});`:""}
            col_index += 1;`;return B},U=()=>{let B=`col_index = col * ${h};`;for(let C=0;C<h*g;C++)B+=`
            let b${C}_data = ${R.getByIndices(`${R.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return B+=`
            var b_value: u32;
            let b_mask: u32 = ${t.bits===2?"0x03030303u":"0x0F0F0F0Fu"};
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${N};
            var b_dequantized_values: ${N};`,B};return`
        var<workgroup> workgroup_shared: array<${_.type.value}, ${g*y}>;
        ${T.declareVariables(...j,_)}
        ${T.mainStart([y,1,1])}
          let output_indices = ${_.offsetToIndices(`(global_idx / ${y}) * ${g}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += ${y}) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize/a};
            ${k()}
            for (var word: u32 = 0; word < ${r}; word += ${c}) {
              ${U()}
              for (var i: u32 = 0; i < ${c}; i++) {
                ${G()}
                word_offset += ${L/a};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${g}) {
            var output_value: ${_.type.value} = ${_.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${y}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${g};
            }
            ${_.setByIndices(`${_.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${a};${c};${h};${g};${y}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:f,dataType:i}],dispatchGroup:{x:b},programUniforms:m}),getShaderSource:$}},Oc=(e,t)=>{let n=e[0].dims,s=n.length,l=n[s-2],u=t.k,d=t.n,p=n.slice(0,s-2),o=E.size(p),r=e[1].dims[2]/4,i=e[0].dataType,a=we(t.k),c=we(r),h=p.concat([l,d]),f=128,g=d%8===0?8:d%4===0?4:1,b=f/g,y=Math.floor(32/t.bits),m=b*c*y,v=m/a,w=m/t.blockSize,x=E.size(h)/g,$=[],T=[o,l,u/a],P=E.convertShape(e[1].dims).slice();P.splice(-1,1,r/c),$.push(...W(T)),$.push(...W(P)),$.push(...W(e[2].dims)),e.length===4&&$.push(...W(E.convertShape(e[3].dims)));let D=[o,l,d];$.push(...W(D));let R=X=>{let j=T.length,S=A("a",e[0].dataType,j,a),ne=A("b",12,P.length,c),_=A("scales",e[2].dataType,e[2].dims.length),O=[S,ne,_],N=e.length===4?A("zero_points",12,e[3].dims.length):void 0;N&&O.push(N);let L=D.length,M=V("output",e[0].dataType,L),G=Pe(e[0].dataType),k=()=>{switch(a){case 1:return`
          let a_data0 = vec4<${G}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${G}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${G}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${G}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw new Error(`${a}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${S.type.value}, ${v}>;
        var<workgroup> inter_results: array<array<${M.type.value}, ${b}>, ${g}>;
        ${X.declareVariables(...O,M)}
        ${X.mainStart([b,g,1])}
          let output_indices = ${M.offsetToIndices(`workgroup_index * ${g}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${w} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${v};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${v}; a_offset += ${f})
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${S.getByIndices(`${S.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${S.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${w} + local_id.x;
            ${N?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/t.bits)}u;
            let zero_point_bytes_per_col = (n_blocks_per_col + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            let zero_point_word = ${N.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${G}((zero_point_word) & ${t.bits===2?"0x3u":"0xFu"});`:`
            // The default zero point is ${Math.pow(2,t.bits-1)} for unsigned ${t.bits}-bit quantization.
            let zero_point = ${G}(${Math.pow(2,t.bits-1).toFixed(1)});`}
            let scale = ${_.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${ne.getByIndices(`${ne.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize/a};
            for (var i: u32 = 0; i < ${c}; i++) {
              let b_value = ${c===1?"b_data":"b_data[i]"};
              ${(()=>{let U=Math.floor(y/8),B="";for(let C=0;C<U;C++){let ge=C*t.bits*4,de=ge+t.bits;B+=`
              ${k()}
              {${t.bits===2?`
                let half_word = b_value >> ${C*16}u;
                let byte_lo = half_word & 0xFFu;
                let byte_hi = (half_word >> 8u) & 0xFFu;
                let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
                let b_value_lower = unpack4xU8(spread_word & 0x03030303u);
                let b_value_upper = unpack4xU8((spread_word >> 2u) & 0x03030303u);`:`
                let b_value_lower = unpack4xU8((b_value >> ${ge}u) & 0x0F0F0F0Fu);
                let b_value_upper = unpack4xU8((b_value >> ${de}u) & 0x0F0F0F0Fu);`}
                let b_quantized_values = mat2x4<${G}>(${Array.from({length:4},(oe,Oe)=>`${G}(b_value_lower[${Oe}]), ${G}(b_value_upper[${Oe}])`).join(", ")});
                let b_dequantized_values = (b_quantized_values - mat2x4<${G}>(${Array(8).fill("zero_point").join(",")})) * scale;
                inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(oe,Oe)=>`${`dot(a_data${Oe}, b_dequantized_values[${Oe}])`}`).join(" + ")};
              }
              word_offset += ${8/a};`}return B})()}
            }
            workgroupBarrier();
          }

          if (local_idx < ${g}) {
            var output_value: ${M.type.value} = ${M.type.value}(0);
            for (var b = 0u; b < ${b}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${M.setByIndices(`${M.type.indices}(batch, row, col + local_idx)`,"output_value")}
            }
          }
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${a};${c};${b};${g}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:h,dataType:i}],dispatchGroup:{x},programUniforms:$}),getShaderSource:R}},i0=(e,t)=>{Ic(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(Oc(e.inputs,t)):e.compute(Sc(e.inputs,t))},o0=e=>ue(e)}),Ec,Pc,Ac,kc,Dc,zc,Nc,Cc,a0,a2=I(()=>{"use strict";K(),Z(),J(),Ec=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},Pc=(e,t,n)=>{let s="";for(let l=t-1;l>=0;--l)s+=`
            k = i32(${e.indicesGet("indices",l)}) - ${q("uniforms.pads",l,n)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${q("uniforms.x_shape",l,t)})) {
              break;
            }
            offset += k * i32(${q("uniforms.x_strides",l,t)});
        `;return`
          value = ${e.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${s}
            value = x[offset];
          }
      `},Ac=(e,t,n)=>{let s="";for(let l=t-1;l>=0;--l)s+=`
                k = i32(${e.indicesGet("indices",l)}) - ${q("uniforms.pads",l,n)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${q("uniforms.x_shape",l,t)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${q("uniforms.x_shape",l,t)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${q("uniforms.x_strides",l,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${s}
              value = x[offset];
          `},kc=(e,t,n)=>{let s="";for(let l=t-1;l>=0;--l)s+=`
                k = i32(${e.indicesGet("indices",l)}) - ${q("uniforms.pads",l,n)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${q("uniforms.x_shape",l,t)})) {
                  k = i32(${q("uniforms.x_shape",l,t)}) - 1;
                }
                offset += k * i32(${q("uniforms.x_strides",l,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${s}
              value = x[offset];
          `},Dc=(e,t,n)=>{let s="";for(let l=t-1;l>=0;--l)s+=`
                k = i32(${e.indicesGet("indices",l)}) - ${q("uniforms.pads",l,n)};
                if (k < 0)  {
                  k += i32(${q("uniforms.x_shape",l,t)}]);
                }
                if (k >= i32(${q("uniforms.x_shape",l,t)})) {
                  k -= i32(${q("uniforms.x_shape",l,t)});
                }
                offset += k * i32(${q("uniforms.x_strides",l,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${s}
              value = x[offset];
          `},zc=(e,t,n)=>{switch(n.mode){case 0:return Pc(e,t,n.pads.length);case 1:return Ac(e,t,n.pads.length);case 2:return kc(e,t,n.pads.length);case 3:return Dc(e,t,n.pads.length);default:throw new Error("Invalid mode")}},Nc=(e,t)=>{let n=E.padShape(e[0].dims.slice(),t.pads),s=e[0].dims,l=E.size(n),u=[{type:12,data:l},{type:6,data:t.pads}],d=e.length>=3&&e[2].data;t.mode===0&&u.push({type:d?e[2].dataType:1,data:t.value}),u.push(...W(e[0].dims,n));let p=["rank"],o=r=>{let i=V("output",e[0].dataType,n.length),a=A("x",e[0].dataType,s.length),c=a.type.value,h=zc(i,s.length,t),f=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&f.push({name:"constant_value",type:d?c:"f32"}),`
            ${r.registerUniforms(f).declareVariables(a,i)}
            ${r.mainStart()}
            ${r.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${i.offsetToIndices("global_idx")};

            var value = ${c}(0);
            ${h}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${d}`,inputDependencies:p},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(E.size(n)/64)},programUniforms:u}),getShaderSource:o}},Cc=(e,t)=>{if(e.length>1){let n=e[1].getBigInt64Array(),s=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,l=e[0].dims.length,u=new Int32Array(2*l).fill(0);if(e.length>=4){let p=e[3].getBigInt64Array();for(let o=0;o<p.length;o++)u[Number(p[o])]=Number(n[o]),u[Number(p[o])+l]=Number(n[o+p.length])}else n.forEach((p,o)=>u[Number(o)]=Number(p));let d=[];return u.forEach(p=>d.push(p)),{mode:t.mode,value:s,pads:d}}else return t},a0=(e,t)=>{Ec(e.inputs);let n=Cc(e.inputs,t);e.compute(Nc(e.inputs,n),{inputs:[0]})}}),Ur,_o,vo,wo,xo,Rc,Bc,$o,To,s0,u0,Io,l0,d0,So,p0,c0,h0,f0,s2=I(()=>{"use strict";Ce(),K(),Z(),J(),Ur=e=>{if(Y.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},_o=(e,t,n)=>{let s=t.format==="NHWC",l=e.dims.slice();s&&l.splice(1,0,l.pop());let u=Object.hasOwnProperty.call(t,"dilations"),d=t.kernelShape.slice(),p=t.strides.slice(),o=u?t.dilations.slice():[],r=t.pads.slice();qn.adjustPoolAttributes(n,l,d,p,o,r);let i=qn.computePoolOutputShape(n,l,p,o,d,r,t.autoPad,t.ceilMode),a=Object.assign({},t);u?Object.assign(a,{kernelShape:d,strides:p,pads:r,dilations:o,cacheKey:t.cacheKey}):Object.assign(a,{kernelShape:d,strides:p,pads:r,cacheKey:t.cacheKey});let c=i.slice();return c.push(c.splice(1,1)[0]),[a,s?c:i]},vo=(e,t)=>{let n=t.format==="NHWC",s=E.size(e),l=E.size(t.kernelShape),u=[{type:12,data:s},{type:12,data:l}],d=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let p=t.kernelShape[t.kernelShape.length-1],o=t.strides[t.strides.length-1],r=t.pads[t.pads.length/2-1],i=t.pads[t.pads.length-1],a=!!(r+i);u.push({type:12,data:p},{type:12,data:o},{type:12,data:r},{type:12,data:i}),d.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let c=!1;if(t.kernelShape.length===2){let h=t.kernelShape[t.kernelShape.length-2],f=t.strides[t.strides.length-2],g=t.pads[t.pads.length/2-2],b=t.pads[t.pads.length-2];c=!!(g+b),u.push({type:12,data:h},{type:12,data:f},{type:12,data:g},{type:12,data:b}),d.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[u,d,!0,a,c]}else{if(n)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let p=E.computeStrides(t.kernelShape);u.push({type:12,data:p},{type:12,data:t.pads},{type:12,data:t.strides}),d.push({name:"kernelStrides",type:"u32",length:p.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let o=t.pads.reduce((r,i)=>r+i);return[u,d,!!o,!1,!1]}},wo=(e,t,n,s,l,u,d,p,o,r,i,a)=>{let c=l.format==="NHWC",h=t.type.value,f=V("output",t.type.tensor,s);if(l.kernelShape.length<=2){let g="",b="",y="",m=n-(c?2:1);if(i?g=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${m}] = indices[${m}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${m}] < 0 || xIndices[${m}]
                      >= uniforms.x_shape[${m}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${u}
                }`:g=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${m}] = indices[${m}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${u}
                }`,l.kernelShape.length===2){let v=n-(c?3:2);a?b=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${v}] = indices[${v}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${v}] < 0 || xIndices[${v}] >= uniforms.x_shape[${v}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:b=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${v}] = indices[${v}] * uniforms.sh - uniforms.phStart + j;
                `,y=`
              }
            `}return`
            ${e.registerUniforms(o).declareVariables(t,f)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${f.offsetToIndices("global_idx")};
              var xIndices = ${f.offsetToIndices("global_idx")};

              var value = ${h}(${p});
              var pad = 0;
              ${b}
              ${g}
              ${y}
              ${d}

              output[global_idx] = value;
            }`}else{if(c)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let g=l.kernelShape.length,b=l.pads.length,y="";return r?y=`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${t.indicesToOffset("xIndices")}];
                ${u}
              }`:y=`
              }
              let x_val = x[${t.indicesToOffset("xIndices")}];
              ${u}
            `,`
            ${e.registerUniforms(o).declareVariables(t,f)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
              let indices = ${f.offsetToIndices("global_idx")};
              var xIndices = ${f.offsetToIndices("global_idx")};

              var offsets: array<u32, ${g}>;

              var value = ${h}(${p});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${g-1}u; j++) {
                  offsets[j] = offset / ${q("uniforms.kernelStrides","j",g)};
                  offset -= offsets[j] * ${q("uniforms.kernelStrides","j",g)};
                }
                offsets[${g-1}] = offset;

                isPad = false;
                for (var j = ${n-g}u; j < ${n}u; j++) {
                  xIndices[j] = indices[j] * ${q("uniforms.strides",`j - ${n-g}u`,g)}
                    + offsets[j - ${n-g}u] - ${q("uniforms.pads","j - 2u",b)};
                  ${y}
              }
              ${d}

              output[global_idx] = value;
            }`}},xo=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,Rc=e=>`${xo(e)};${e.countIncludePad}`,Bc=e=>`${xo(e)};${e.storageOrder};${e.dilations}`,$o=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),To=(e,t,n,s)=>{let[l,u]=_o(t,s,n),d=A("x",t.dataType,t.dims.length),p=d.type.value,o="value += x_val;",r="";l.countIncludePad?r+=`value /= ${p}(uniforms.kernelSize);`:r+=`value /= ${p}(i32(uniforms.kernelSize) - pad);`;let[i,a,c,h,f]=vo(u,l);i.push(...W(t.dims,u));let g=["rank"];return{name:e,shaderCache:{hint:`${s.cacheKey};${c};${h};${f}`,inputDependencies:g},getRunData:()=>({outputs:[{dims:u,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(E.size(u)/64)},programUniforms:i}),getShaderSource:b=>wo(b,d,t.dims.length,u.length,l,o,r,0,a,c,h,f)}},s0=e=>{let t=e.count_include_pad!==0,n=$o(e);if(n.ceilMode!==0)throw new Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding/divisor) is not yet implemented in the WebGPU AveragePool kernel");let s={countIncludePad:t,...n,cacheKey:""};return{...s,cacheKey:Rc(s)}},u0=(e,t)=>{Ur(e.inputs),e.compute(To("AveragePool",e.inputs[0],!1,t))},Io={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},l0=e=>{let t=e.format;return{format:t,...Io,cacheKey:t}},d0=(e,t)=>{Ur(e.inputs),e.compute(To("GlobalAveragePool",e.inputs[0],!0,t))},So=(e,t,n,s)=>{let[l,u]=_o(t,s,n),d=`
      value = max(x_val, value);
    `,p="",o=A("x",t.dataType,t.dims.length),r=["rank"],[i,a,c,h,f]=vo(u,l);return i.push(...W(t.dims,u)),{name:e,shaderCache:{hint:`${s.cacheKey};${c};${h};${f}`,inputDependencies:r},getRunData:()=>({outputs:[{dims:u,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(E.size(u)/64)},programUniforms:i}),getShaderSource:g=>wo(g,o,t.dims.length,u.length,l,d,p,t.dataType===10?-65504:-1e5,a,c,h,f)}},p0=(e,t)=>{Ur(e.inputs),e.compute(So("MaxPool",e.inputs[0],!1,t))},c0=e=>{let t=e.storage_order,n=e.dilations,s=$o(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(s.ceilMode!==0)throw new Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding) is not yet implemented in the WebGPU MaxPool kernel");let l={storageOrder:t,dilations:n,...s,cacheKey:""};return{...l,cacheKey:Bc(l)}},h0=e=>{let t=e.format;return{format:t,...Io,cacheKey:t}},f0=(e,t)=>{Ur(e.inputs),e.compute(So("GlobalMaxPool",e.inputs[0],!0,t))}}),jc,Mc,g0,m0,u2=I(()=>{"use strict";K(),Z(),xe(),J(),jc=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((n,s)=>n===e[2].dims[s]).reduce((n,s)=>n&&s,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((l,u)=>u===t.axis||l===e[0].dims[u]).reduce((l,u)=>l&&u,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let n=e[0].dims[t.axis],s=e[1].dims[t.axis];if(t.blockSize<Math.ceil(n/s)||t.blockSize>Math.ceil(n/(s-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},Mc=(e,t)=>{let n=E.normalizeAxis(t.axis,e[0].dims.length),s=e[0].dataType,l=s===3,u=e[0].dims,d=e[1].dataType,p=E.size(u),o=s===3||s===2,r=o?[Math.ceil(E.size(e[0].dims)/4)]:e[0].dims,i=e[1].dims,a=e.length>2?e[2]:void 0,c=a?o?[Math.ceil(E.size(a.dims)/4)]:a.dims:void 0,h=i.length===0||i.length===1&&i[0]===1,f=h===!1&&i.length===1,g=we(p),b=h&&(!o||g===4),y=b?g:1,m=b&&!o?g:1,v=A("input",o?12:s,r.length,m),w=A("scale",d,i.length),x=a?A("zero_point",o?12:s,c.length):void 0,$=V("output",d,u.length,y),T=[v,w];x&&T.push(x);let P=[r,i];a&&P.push(c);let D=[{type:12,data:p/y},{type:12,data:n},{type:12,data:t.blockSize},...W(...P,u)],R=X=>{let j=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${X.registerUniforms(j).declareVariables(...T,$)}
      ${X.mainStart()}
          ${X.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${$.offsetToIndices("global_idx")};

          // Set input x
          ${o?`
            let input = ${v.getByOffset("global_idx / 4")};
            let x_vec = ${l?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${y===1?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${v.getByOffset("global_idx")};`};

          // Set scale input
          ${h?`let scale_value= ${w.getByOffset("0")}`:f?`
            let scale_index = ${$.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${w.getByOffset("scale_index")};`:`
            var scale_indices: ${w.type.indices} = output_indices;
            let index = ${w.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${w.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${w.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${x?h?o?`
                let zero_point_input = ${x.getByOffset("0")};
                let zero_point_vec =  ${l?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${x.getByOffset("0")}`:f?o?`
                let zero_point_index = ${$.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${x.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${l?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${$.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${x.getByOffset("zero_point_index")};`:o?`
                let zero_point_offset = ${w.indicesToOffset("scale_indices")};
                let zero_point_input = ${x.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${l?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${x.getByIndices("scale_indices")};`:`let zero_point_value = ${o?l?"i32":"u32":v.type.value}(0);`};
      // Compute and write output
      ${$.setByOffset("global_idx",`${$.type.value}(x_value - zero_point_value) * scale_value`)};
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:x?["rank","rank","rank"]:["rank","rank"]},getShaderSource:R,getRunData:()=>({outputs:[{dims:u,dataType:d}],dispatchGroup:{x:Math.ceil(p/y/64),y:1,z:1},programUniforms:D})}},g0=(e,t)=>{jc(e.inputs,t),e.compute(Mc(e.inputs,t))},m0=e=>ue({axis:e.axis,blockSize:e.blockSize})}),Fc,Lc,b0,l2=I(()=>{"use strict";Ce(),K(),J(),Fc=(e,t,n)=>{let s=e===t,l=e<t&&n<0,u=e>t&&n>0;if(s||l||u)throw new Error("Range these inputs' contents are invalid.")},Lc=(e,t,n,s)=>{let l=Math.abs(Math.ceil((t-e)/n)),u=[l],d=l,p=[{type:12,data:d},{type:s,data:e},{type:s,data:n},...W(u)],o=r=>{let i=V("output",s,u.length),a=i.type.value,c=[{name:"outputSize",type:"u32"},{name:"start",type:a},{name:"delta",type:a}];return`
        ${r.registerUniforms(c).declareVariables(i)}
        ${r.mainStart()}
        ${r.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${a}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${s}`},getShaderSource:o,getRunData:()=>({outputs:[{dims:u,dataType:s}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:p})}},b0=e=>{let t=0,n=0,s=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],n=e.inputs[1].getInt32Array()[0],s=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],n=e.inputs[1].getFloat32Array()[0],s=e.inputs[2].getFloat32Array()[0]),Y.webgpu.validateInputContent&&Fc(t,n,s),e.compute(Lc(t,n,s,e.inputs[0].dataType),{inputs:[]})}}),Vc,Uc,y0,_0,d2=I(()=>{"use strict";K(),Z(),xe(),J(),Vc=(e,t,n,s)=>{if(e!=="none"&&s!=="i32"&&s!=="u32"&&s!=="f32")throw new Error(`Input ${s} is not supported with reduction ${e}.`);let l=`{
                var oldValue = 0;
                loop {
                  let newValueF32 =`,u=`;
                  let newValue = bitcast<i32>(newValueF32);
                  let res = atomicCompareExchangeWeak(&${t}, oldValue, newValue);
                  if res.exchanged {
                    break;
                  }
                  oldValue = res.old_value;
                }
              }`;switch(e){case"none":return`${t}=${n};`;case"add":return s==="i32"||s==="u32"?`atomicAdd(&${t}, bitcast<${s}>(${n}));`:`
              ${l}bitcast<${s}>(oldValue) + (${n})${u}`;case"max":return s==="i32"||s==="u32"?`atomicMax(&${t}, bitcast<${s}>(${n}));`:`
                ${l}max(bitcast<f32>(oldValue), (${n}))${u}`;case"min":return s==="i32"||s==="u32"?`atomicMin(&${t}, bitcast<${s}>(${n}));`:`${l}min(bitcast<${s}>(oldValue), (${n}))${u}`;case"mul":return`${l}(bitcast<${s}>(oldValue) * (${n}))${u}`;default:throw new Error(`Reduction ${e} is not supported.`)}},Uc=(e,t)=>{let n=e[0].dims,s=e[1].dims,l=n,u=1,d=Math.ceil(E.sizeToDimension(s,s.length-1)/u),p=s[s.length-1],o=E.sizeFromDimension(n,p),r=[{type:12,data:d},{type:12,data:p},{type:12,data:o},...W(e[1].dims,e[2].dims,l)],i=a=>{let c=A("indices",e[1].dataType,e[1].dims.length),h=A("updates",e[2].dataType,e[2].dims.length,u),f=t.reduction!=="none"&&t.reduction!==""?qb("output",e[0].dataType,l.length):V("output",e[0].dataType,l.length,u);return`
      ${a.registerUniform("output_size","u32").registerUniform("last_index_dimension","u32").registerUniform("num_updates_elements","u32").declareVariables(c,h,f)}
      ${a.mainStart()}
        ${a.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
  var data_offset = 0u;
  let indices_start = uniforms.last_index_dimension * global_idx;
  let indices_end = indices_start + uniforms.last_index_dimension;
  for (var i = indices_start; i < indices_end; i++) {
    var index = i32(indices[i].x);
    ${e[0].dims.length===1?`
    let element_count_dim = uniforms.output_strides;
    let dim_value = uniforms.output_shape;`:`
    let element_count_dim = uniforms.output_strides[i - indices_start];
    let dim_value = uniforms.output_shape[i - indices_start];`}
    if (index >= 0) {
      if (index >= i32(dim_value)) {
        index = i32(dim_value - 1);
      }
    } else {
      if (index < -i32(dim_value)) {
        index = 0;
      } else {
        index += i32(dim_value);
      }
    }
    data_offset += u32((u32(index) * element_count_dim));
  }

  for (var i = 0u; i < uniforms.num_updates_elements; i++) {
    let value = updates[uniforms.num_updates_elements * global_idx + i];
    ${Vc(t.reduction,"output[data_offset + i]","value",f.type.value)}
  }

      }`};return{name:"ScatterND",shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:l,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:r}),getShaderSource:i}},y0=e=>ue({reduction:e.reduction}),_0=(e,t)=>{e.compute(Uc(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),qc,Gc,Hc,Oo,Wc,Kc,Xc,Zc,Jc,Qc,Yc,eh,Eo,th,rh,nh,ih,oh,v0,w0,p2=I(()=>{"use strict";K(),Z(),xe(),J(),qc=(e,t)=>{if(e.every(n=>n>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},Gc=(e,t,n)=>{t.every(l=>l>=0&&l<n||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let s=new Array(n).fill(1);return t.forEach((l,u)=>s[l]=e[u]),s},Hc=(e,t,n,s,l,u)=>{let[d,p,o]=n>10?[1,2,3]:[-1,e.length>1?1:-1,-1],r=e[0].dims.length;if(d>0&&e.length>d&&e[d].dims.length>0)e[d].getFloat32Array().forEach(i=>u.push(i));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(p>0&&e.length>p&&e[p].dims.length===1&&e[p].dims[0]>0){if(e[p].getFloat32Array().forEach(i=>s.push(i)),s.length!==0&&s.length!==r&&n>=18&&s.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");qc(s,t),t.axes.length>0&&Gc(s,t.axes,r).forEach((i,a)=>s[a]=i)}if(o>0&&e.length>o&&e[o].dims.length===1&&e[o].dims[0]>0&&(e[o].getBigInt64Array().forEach(i=>l.push(Number(i))),l.length!==0&&l.length!==r&&n>=18&&l.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(s.length!==0&&s.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(l.length!==0&&l.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof s<"u"&&typeof l<"u"&&s.length>0&&l.length>r)throw new Error("Resize requires only of scales or sizes to be specified")},Oo=(e,t,n,s)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${s}(big / (${n}));
  let fract = ${s}(big % (${n})) / ${s}(${n});
  return whole + fract;
`,Wc=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${Oo("xResized","lengthOriginal","lengthResized",t)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${Oo("xResized","lengthOriginal - 1","lengthResized - 1",t)}
                  }`;case"tf_crop_and_resize":return`if (lengthResized > 1) {
                    return ${t}(roiStart) * ${t}(lengthOriginal - 1) +
                        (${t}(xResized) * ${t}(roiEnd - roiStart) * ${t}(lengthOriginal - 1)) /
                        ${t}(lengthResized - 1);
                  } else {
                    return 0.5 * ${t}(roiStart + roiEnd) * ${t}(lengthOriginal - 1);
                  }`;case"half_pixel_symmetric":return`const outputWidth = ${t}xScale * ${t}(lengthResized);
                  const adjustment = ${t}(lengthResized) / outputWidth;
                  const center = ${t}(lengthOriginal) / 2;
                  const offset = center * (1 - adjustment);
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",Kc=(e,t,n)=>`fn getNearestPixelFromOriginal(xOriginal: ${n}, isDownSample: bool) -> ${n} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",Xc=(e,t,n)=>{let s=new Array(n).fill(0).concat(new Array(n).fill(1)),l=e.length===0?s:e.slice();return t.length>0?(t.forEach((u,d)=>{s[u]=l[d],s[d+n]=l[t.length+d]}),s):l},Zc=(e,t,n,s)=>{let l=[];if(n.length>0)if(s.length>0){if(e.forEach(u=>l.push(u)),Math.max(...s)>e.length)throw new Error("axes is out of bound");s.forEach((u,d)=>l[u]=n[d])}else n.forEach(u=>l.push(u));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");l=e.map((u,d)=>Math.round(u*t[d]))}return l},Jc=(e,t,n)=>{let s=(()=>{switch(n.keepAspectRatioPolicy){case"not_larger":return n.axes.length>0?Math.min(...n.axes.map(u=>t[u]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return n.axes.length>0?Math.max(...n.axes.map(u=>t[u]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${n.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let l=e.slice();return n.axes.length>0?(n.axes.forEach(u=>t[u]=s),n.axes.forEach(u=>l[u]=Math.round(e[u]*t[u]))):(t.fill(s,0,t.length),l.forEach((u,d)=>l[d]=Math.round(u*t[d]))),l},Qc=(e,t,n,s,l)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> array<${e.type.value}, ${n.length}> {
      var original_indices: array<${e.type.value}, ${n.length}>;
      for (var i:u32 = 0; i < ${n.length}; i++) {
        var output_index = ${e.indicesGet("output_indices","i")};
        var scale = ${q("uniforms.scales","i",s)};
        var roi_low = ${q("uniforms.roi","i",l)};
        var roi_hi = ${q("uniforms.roi",`i + ${t.length}`,l)};
        if (scale == 1.0) {
          original_indices[i] = ${e.type.value}(output_index);
        } else {
          var input_shape_i = ${q("uniforms.input_shape","i",t.length)};
          var output_shape_i = ${q("uniforms.output_shape","i",n.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`,Yc=(e,t,n,s,l,u,d)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
      var input_indices: ${e.type.indices};
      for (var i:u32 = 0; i < ${s.length}; i++) {
        var output_index = ${t.indicesGet("output_indices","i")};
        var input_index: u32;
        var scale = ${q("uniforms.scales","i",l)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${q("uniforms.roi","i",u)};
          var roi_hi = ${q("uniforms.roi",`i + ${n.length}`,u)};
          var input_shape_i = ${q("uniforms.input_shape","i",n.length)};
          var output_shape_i = ${q("uniforms.output_shape","i",s.length)};
          var original_idx = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                        input_shape_i, roi_low, roi_hi);
          if (!${d} || (original_idx >= 0 && original_idx < ${t.type.value}(input_shape_i))) {
            if (original_idx < 0) {
              input_index = 0;
            } else if (original_idx > ${t.type.value}(input_shape_i - 1)) {
              input_index = input_shape_i - 1;
            } else {
              input_index = u32(getNearestPixelFromOriginal(original_idx, scale < 1));
            }
          } else {
            input_index = u32(original_idx);
          }
        }
        ${e.indicesSet("input_indices","i","input_index")}
      }
      return input_indices;
    }`,eh=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${q("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,Eo=(e,t,n,s)=>e.rank>s?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",n,"batch")};
`:"",th=(e,t,n,s,l)=>{let[u,d,p,o]=n.length===2?[-1,0,1,-1]:[0,2,3,1],r=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${r} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",d,`max(0, min(row, ${n[d]} - 1))`)};
      ${e.indicesSet("input_indices",p,`max(0, min(col, ${n[p]} - 1))`)};
      ${Eo(e,o,u,2)}
      return ${e.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${r} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${r} = originalIndices[${d}];
      var col:${r} = originalIndices[${p}];
      ${s?`if (row < 0 || row > (${n[d]} - 1) || col < 0 || col > (${n[p]} - 1)) {
        return ${l};
      }`:""};
      row = max(0, min(row, ${n[d]} - 1));
      col = max(0, min(col, ${n[p]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${n.length>2?`u32(originalIndices[${o}])`:"0"};
      var batch: u32 =  ${n.length>2?`u32(originalIndices[${u}])`:"0"};
      var x11: ${r} = getInputValue(batch, channel, row1, col1);
      var x12: ${r} = getInputValue(batch, channel, row1, col2);
      var x21: ${r} = getInputValue(batch, channel, row2, col1);
      var x22: ${r} = getInputValue(batch, channel, row2, col2);
      var dx1: ${r} = abs(row - ${r}(row1));
      var dx2: ${r} = abs(${r}(row2) - row);
      var dy1: ${r} = abs(col - ${r}(col1));
      var dy2: ${r} = abs(${r}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`},rh=(e,t,n,s,l,u,d,p,o,r)=>{let i=n.length===2,a=!0,[c,h]=i?[0,1]:a?[2,3]:[1,2],f=e.type.value,g=b=>{let y=b===c?"row":"col";return`
      fn ${y}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${f} {
        var output_index = ${t.indicesGet("output_indices",b)};
        var originalIdx: ${f} = getOriginalCoordinateFromResizedCoordinate(output_index, ${l[b]},
        ${s[b]}, ${n[b]}, ${u[b]}, ${u[b]} + ${n.length});
        var fractOriginalIdx: ${f} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${p} && (originalIdx < 0 || originalIdx > (${n[b]} - 1))) {
          return ${o};
        }
        var data: array<${f}, 4> = array<${f}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${y}: ${f} = originalIdx + ${f}(i);
          if (${y} < 0 || ${y} >= ${n[b]}) {
            ${r?`coefs[i + 1] = 0.0;
                        continue;`:p?`return ${o};`:`${y} = max(0, min(${y}, ${n[b]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet("input_indices_copy",b,`u32(${y})`)};
          data[i + 1] = ${b===c?e.getByIndices("input_indices_copy"):"rowCubicInterpolation(input_indices_copy, output_indices)"};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${g(c)};
    ${g(h)};
  fn getCubicInterpolationCoefs(s: ${f}) -> array<${f}, 4> {
    var absS = abs(s);
    var coeffs: array<${f}, 4> = array<${f}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${f} = 1.0 - absS;
    var twoMinusAbsS: ${f} = 2.0 - absS;
    var onePlusAbsS: ${f} = 1.0 + absS;
    coeffs[0] = ((${d} * onePlusAbsS - 5 * ${d}) * onePlusAbsS + 8 * ${d}) * onePlusAbsS - 4 * ${d};
    coeffs[1] = ((${d} + 2) * absS - (${d} + 3)) * absS * absS + 1;
    coeffs[2] = ((${d} + 2) * oneMinusAbsS - (${d} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${d} * twoMinusAbsS - 5 * ${d}) * twoMinusAbsS + 8 * ${d}) * twoMinusAbsS - 4 * ${d};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${f}, 4>, coefs: array<${f}, 4>) -> ${f} {
    var coefsSum: ${f} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${t.type.indices}) -> ${f} {
    var input_indices: ${e.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `},nh=(e,t,n,s,l)=>{let[u,d,p,o,r]=n.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],i=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${i} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",d,`max(0, min(depth, ${n[d]} - 1))`)};
      ${e.indicesSet("input_indices",p,`max(0, min(height, ${n[p]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(width, ${n[o]} - 1))`)};
      ${Eo(e,r,u,3)}
      return ${e.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${i} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${i} = originalIndices[${d}];
      var height:${i} = originalIndices[${p}];
      var width:${i} = originalIndices[${o}];
      ${s?`if (depth < 0 || depth > (${n[d]} - 1) || height < 0 || height > (${n[p]} - 1) || width < 0 || (width > ${n[o]} - 1)) {
      return ${l};
        }`:""};

    depth = max(0, min(depth, ${n[d]} - 1));
      height = max(0, min(height, ${n[p]} - 1));
      width = max(0, min(width, ${n[o]} - 1));
      var depth1: u32 = u32(depth);
      var height1: u32 = u32(height);
      var width1: u32 = u32(width);
      var depth2: u32 = u32(depth + 1);
      var height2: u32 = u32(height + 1);
      var width2: u32 = u32(width + 1);
      var channel: u32 = ${n.length>3?`u32(originalIndices[${r}])`:"0"};
      var batch: u32 =  ${n.length>3?`u32(originalIndices[${u}])`:"0"};

      var x111: ${i} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${i} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${i} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${i} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${i} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${i} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${i} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${i} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${i} = abs(depth - ${i}(depth1));
      var dx2: ${i} = abs(${i}(depth2) - depth);
      var dy1: ${i} = abs(height - ${i}(height1));
      var dy2: ${i} = abs(${i}(height2) - height);
      var dz1: ${i} = abs(width - ${i}(width1));
      var dz2: ${i} = abs(${i}(width2) - width);
      if (depth1 == depth2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (height1 == height2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      if (width1 == width2) {
        dz1 = 0.5;
        dz2 = 0.5;
      }
      return (x111 * dx2 * dy2 * dz2 + x112 * dx2 * dy2 * dz1 + x121 * dx2 * dy1 *dz2 + x122 * dx2 * dy1 * dz1 +
              x211 * dx1 * dy2 * dz2 + x212 * dx1 * dy2 * dz1 + x221 * dx1 * dy1 *dz2 + x222 * dx1 * dy1 * dz1);
    }`},ih=(e,t,n,s,l,u)=>{let d=e.dims,p=Xc(u,t.axes,d.length),o=Zc(d,s,l,t.axes),r=s.slice();s.length===0&&(r=d.map((m,v)=>m===0?1:o[v]/m),t.keepAspectRatioPolicy!=="stretch"&&(o=Jc(d,r,t)));let i=V("output",e.dataType,o.length),a=A("input",e.dataType,d.length),c=E.size(o),h=d.length===o.length&&d.every((m,v)=>m===o[v]),f=t.coordinateTransformMode==="tf_crop_and_resize",g=t.extrapolationValue,b=a.type.value,y=m=>`
      ${h?"":`
      ${Wc(t.coordinateTransformMode,b)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${eh(a,d)};
              ${Kc(t.nearestMode,n,b)};
              ${Yc(a,i,d,o,r.length,p.length,f)};
              `;case"linear":return`
              ${Qc(i,d,o,r.length,p.length)};
              ${(()=>{if(d.length===2||d.length===4)return`${th(a,i,d,f,g)}`;if(d.length===3||d.length===5)return`${nh(a,i,d,f,g)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(d.length===2||d.length===4)return`${rh(a,i,d,o,r,p,t.cubicCoeffA,f,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${m.registerUniform("output_size","u32").registerUniform("scales","f32",r.length).registerUniform("roi","f32",p.length).declareVariables(a,i)}
      ${m.mainStart()}
        ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
        ${h?"output[global_idx] = input[global_idx];":`
        let output_indices = ${i.offsetToIndices("global_idx")};
        var input_indices: ${a.type.indices};
        ${(()=>{switch(t.mode){case"nearest":return`input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${a.getByIndices("input_indices")};
                } else {
                  output[global_idx] = ${t.extrapolationValue};
                }`;case"linear":return`output[global_idx] = ${d.length===2||d.length===4?"bilinearInterpolation":"trilinearInterpolation"}(output_indices);`;case"cubic":return"output[global_idx] = bicubicInterpolation(output_indices);";default:throw Error(`Unsupported resize mode: ${t.mode}`)}})()};
`}
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${n}|${r.length>0?t.mode==="cubic"?r:r.length:""}|${l.length>0?l:""}|${p.length>0?p:""}|${h}|${t.mode==="nearest"?d.length:d}`,inputDependencies:["rank"]},getShaderSource:y,getRunData:()=>({outputs:[{dims:o,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:[{type:12,data:c},{type:1,data:r},{type:1,data:p},...W(d,o)]})}},oh=e=>{let t=e.customDataBuffer;return new Uint32Array(t.buffer,t.byteOffset,1)[0]},v0=(e,t)=>{let n=[],s=[],l=[],u=oh(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");Hc(e.inputs,t,u,n,s,l),e.compute(ih(e.inputs[0],t,u,n,s,l),{inputs:[0]})},w0=e=>{let t=e.antialias,n=e.axes,s=e.coordinateTransformMode,l=e.cubicCoeffA,u=e.excludeOutside!==0,d=e.extrapolationValue,p=e.keepAspectRatioPolicy,o=e.mode,r=e.nearestMode===""?"simple":e.nearestMode;return ue({antialias:t,axes:n,coordinateTransformMode:s,cubicCoeffA:l,excludeOutside:u,extrapolationValue:d,keepAspectRatioPolicy:p,mode:o,nearestMode:r})}}),ah,sh,x0,c2=I(()=>{"use strict";K(),Z(),J(),ah=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],n=e[1],s=e[2];if(t.dataType!==n.dataType||t.dataType!==s.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(n.dims.length!==3&&n.dims.length!==2)throw new Error("Skip must be 2D or 3D");let l=t.dims[t.dims.length-1],u=t.dims[t.dims.length-2];if(n.dims[n.dims.length-1]!==l)throw new Error("Skip must have the same hidden size as input");if(n.dims[n.dims.length-2]!==u)throw new Error("Skip must have the same sequence length as input");if(s.dims.length!==1)throw new Error("Gamma must be 1D");if(s.dims[s.dims.length-1]!==l)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let d=e[3];if(d.dims.length!==1)throw new Error("Beta must be 1D");if(d.dims[d.dims.length-1]!==l)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let d=e[4];if(d.dims.length!==1)throw new Error("Bias must be 1D");if(d.dims[d.dims.length-1]!==l)throw new Error("Bias must have the same hidden size as input")}},sh=(e,t,n,s)=>{let l=t.simplified,u=e[0].dims,d=E.size(u),p=u,o=d,r=u.slice(-1)[0],i=s?u.slice(0,-1).concat(1):[],a=!l&&e.length>3,c=e.length>4,h=s&&n>1,f=s&&n>2,g=n>3,b=64,y=we(r),m=[{type:12,data:o},{type:12,data:y},{type:12,data:r},{type:1,data:t.epsilon}],v=x=>{let $=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],T=[A("x",e[0].dataType,e[0].dims,y),A("skip",e[1].dataType,e[1].dims,y),A("gamma",e[2].dataType,e[2].dims,y)];a&&T.push(A("beta",e[3].dataType,e[3].dims,y)),c&&T.push(A("bias",e[4].dataType,e[4].dims,y)),T.push(V("output",e[0].dataType,p,y)),h&&T.push(V("mean_output",1,i)),f&&T.push(V("inv_std_output",1,i)),g&&T.push(V("input_skip_bias_sum",e[0].dataType,p,y));let P=Pe(e[0].dataType),D=Pe(1,y);return`

      ${x.registerUniforms($).declareVariables(...T)}
      var<workgroup> sum_shared : array<${D}, ${b}>;
      var<workgroup> sum_squared_shared : array<${D}, ${b}>;

      ${x.mainStart([b,1,1])}
        let ix = local_id.x;
        let iy = global_id.x / ${b};

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / ${b};
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == ${b-1}) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${c?"bias[offset1d + i]":P+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${g?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${wr(P,y,"value")};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = ${b};
        for (var curr_size = reduce_size >> 1;  curr_size > 0; curr_size = reduce_size >> 1) {
          reduce_size = curr_size + (reduce_size & 1);
          if (ix < curr_size) {
            sum_shared[ix] += sum_shared[ix + reduce_size];
            sum_squared_shared[ix] += sum_squared_shared[ix + reduce_size];
          }
          workgroupBarrier();
        }

        let sum = sum_shared[0];
        let square_sum = sum_squared_shared[0];
        let mean = ${Rt("sum",y)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${Rt("square_sum",y)} / f32(uniforms.hidden_size) ${l?"":"- mean * mean"} + uniforms.epsilon);
        ${h?"mean_output[global_idx] = mean;":""}
        ${f?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${l?"":`- ${P}(mean)`}) *
            ${P}(inv_std_dev) * gamma[offset1d + i]
            ${a?"+ beta[offset1d + i]":""};
        }
      }`},w=[{dims:p,dataType:e[0].dataType}];return n>1&&w.push({dims:i,dataType:1}),n>2&&w.push({dims:i,dataType:1}),n>3&&w.push({dims:u,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${y};${h};${f};${g}`,inputDependencies:e.map((x,$)=>"type")},getShaderSource:v,getRunData:()=>({outputs:w,dispatchGroup:{x:Math.ceil(o/r)},programUniforms:m})}},x0=(e,t)=>{ah(e.inputs);let n=[0];e.outputCount>1&&n.push(-3),e.outputCount>2&&n.push(-3),e.outputCount>3&&n.push(3),e.compute(sh(e.inputs,t,e.outputCount,!1),{outputs:n})}}),uh,qr,lh,Po,dh,ph,$0,T0,h2=I(()=>{"use strict";K(),Z(),xe(),J(),uh=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((n,s)=>{if(e[s+1].dataType!==6&&e[s+1].dataType!==7)throw new Error(`Input ${s} must be an array of int32 or int64`)})},qr=(e,t)=>{let n=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(s=>n.push(Number(s)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(s=>n.push(Number(s)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return n},lh=(e,t)=>{if(e.length>1){let n=qr(e,1),s=qr(e,2),l=qr(e,3);return l.length===0&&(l=[...Array(e[0].dims.length).keys()]),ue({starts:n,ends:s,axes:l})}else return t},Po=(e,t,n,s,l)=>{let u=e;return e<0&&(u+=n[s[t]]),l[t]<0?Math.max(0,Math.min(u,n[s[t]]-1)):Math.max(0,Math.min(u,n[s[t]]))},dh=(e,t,n)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
          var input_indices: ${e.type.indices};
          var carry = 0u;
          for (var i = ${n.length-1}; i >= 0; i--) {
            let input_shape_i = ${q("uniforms.input_shape","i",n.length)};
            let steps_i = ${q("uniforms.steps","i",n.length)};
            let signs_i = ${q("uniforms.signs","i",n.length)};
            let starts_i = ${q("uniforms.starts","i",n.length)};
            var output_index = ${t.indicesGet("output_indices","i")};
            var input_index = output_index * steps_i + starts_i + carry;
            carry = input_index / input_shape_i;
            input_index = input_index % input_shape_i;
            if (signs_i < 0) {
              input_index = input_shape_i - input_index - 1u + starts_i;
            }
            ${e.indicesSet("input_indices","i","input_index")};
          }
          return input_indices;
      }`,ph=(e,t)=>{let n=e[0].dims,s=E.size(n),l=t.axes.length>0?E.normalizeAxes(t.axes,n.length):[...Array(n.length).keys()],u=qr(e,4);u.forEach(y=>y!==0||(()=>{throw new Error("step cannot be 0")})),u.length===0&&(u=Array(l.length).fill(1));let d=t.starts.map((y,m)=>Po(y,m,n,l,u)),p=t.ends.map((y,m)=>Po(y,m,n,l,u));if(l.length!==d.length||l.length!==p.length)throw new Error("start, ends and axes should have the same number of elements");if(l.length!==n.length)for(let y=0;y<n.length;++y)l.includes(y)||(d.splice(y,0,0),p.splice(y,0,n[y]),u.splice(y,0,1));let o=u.map(y=>Math.sign(y));u.forEach((y,m,v)=>{if(y<0){let w=(p[m]-d[m])/y,x=d[m],$=x+w*u[m];d[m]=$,p[m]=x,v[m]=-y}});let r=n.slice(0);l.forEach((y,m)=>{r[y]=Math.ceil((p[y]-d[y])/u[y])});let i={dims:r,dataType:e[0].dataType},a=V("output",e[0].dataType,r.length),c=A("input",e[0].dataType,e[0].dims.length),h=E.size(r),f=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:d.length},{name:"signs",type:"i32",length:o.length},{name:"steps",type:"u32",length:u.length}],g=[{type:12,data:h},{type:12,data:d},{type:6,data:o},{type:12,data:u},...W(e[0].dims,r)],b=y=>`
      ${y.registerUniforms(f).declareVariables(c,a)}
        ${dh(c,a,n)}
        ${y.mainStart()}
          ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${a.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${a.setByOffset("global_idx",c.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${o.length}_${d.length}_${u.length}`,inputDependencies:["rank"]},getShaderSource:b,getRunData:()=>({outputs:[i],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:g})}},$0=(e,t)=>{uh(e.inputs,t);let n=lh(e.inputs,t);e.compute(ph(e.inputs,n),{inputs:[0]})},T0=e=>{let t=e.starts,n=e.ends,s=e.axes;return ue({starts:t,ends:n,axes:s})}}),ch,hh,I0,S0,f2=I(()=>{"use strict";K(),Z(),xe(),jt(),J(),ch=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},hh=(e,t)=>{let n=e.inputs[0],s=n.dims,l=E.size(s),u=s.length,d=E.normalizeAxis(t.axis,u),p=d<s.length-1,o,r=[];p?(r=Array.from({length:u},(T,P)=>P),r[d]=u-1,r[u-1]=d,o=e.compute(qe(n,r),{inputs:[n],outputs:[-1]})[0]):o=n;let i=o.dims,a=i[u-1],c=l/a,h=we(a),f=a/h,g=64;c===1&&(g=256);let b=(T,P)=>P===4?`max(max(${T}.x, ${T}.y), max(${T}.z, ${T}.w))`:P===2?`max(${T}.x, ${T}.y)`:P===3?`max(max(${T}.x, ${T}.y), ${T}.z)`:T,y=A("x",o.dataType,o.dims,h),m=V("result",o.dataType,o.dims,h),v=y.type.value,w=Pe(o.dataType)==="f32"?`var threadMax = ${v}(-3.4028234663852886e+38f);`:`var threadMax = ${v}(-65504.0h);`,x=T=>`
      var<workgroup> rowMaxShared : ${v};
      var<workgroup> rowSumShared : ${v};
      var<workgroup> threadShared : array<${v}, ${g}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${v} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${v}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${T.registerUniform("packedCols","i32").declareVariables(y,m)}
      ${T.mainStart(g)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${g};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${w}
        for (var col = lindex; col < cols; col += wg) {
          let value = getValue(row, col, row_stride);
          threadMax = max(threadMax, value);
        }
        if (lindex < cols) {
          threadShared[lindex] = threadMax;
        }
        workgroupBarrier();

        var reduceSize = min(cols, wg);
        for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
          reduceSize = currSize + (reduceSize & 1);
          if (lindex < currSize) {
            threadShared[lindex] = max(threadShared[lindex], threadShared[lindex + reduceSize]);
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowMaxShared = ${v}(${b("threadShared[0]",h)});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${v}(0.0);
        for (var col = lindex; col < cols; col += wg) {
          let subExp = exp(getValue(row, col, row_stride) - rowMaxShared);
          threadSum += subExp;
        }
        threadShared[lindex] = threadSum;
        workgroupBarrier();

        for (var currSize = wg >> 1;  currSize > 0; currSize = currSize >> 1) {
          if (lindex < currSize) {
            threadShared[lindex] = threadShared[lindex] + threadShared[lindex + currSize];
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowSumShared = ${v}(${Rt("threadShared[0]",h)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          var value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          // max operation protects against NaN since all values should be >=0
          value = max(value, ${v}(0.0));
          setValue(row, col, row_stride, value);
        }
      }`,$=e.compute({name:"Softmax",shaderCache:{hint:`${h};${g}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:i,dataType:o.dataType}],dispatchGroup:{x:c},programUniforms:[{type:6,data:f}]}),getShaderSource:x},{inputs:[o],outputs:[p?-1:0]})[0];p&&e.compute(qe($,r),{inputs:[$]})},I0=(e,t)=>{ch(e.inputs),hh(e,t)},S0=e=>ue({axis:e.axis})}),Ao,fh,gh,mh,O0,g2=I(()=>{"use strict";K(),Z(),J(),Ao=e=>Array.from(e.getBigInt64Array(),Number),fh=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(Ao(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},gh=(e,t)=>{let n=[];for(let s=0;s<e.length;++s)n.push(e[s]*t[s]);return n},mh=(e,t)=>{let n=e[0].dims,s=t??Ao(e[1]),l=gh(n,s),u=E.size(l),d=e[0].dataType,p=A("input",d,n.length),o=V("output",d,l.length),r=i=>`
      const inputShape = ${p.indices(...n)};
      ${i.registerUniform("output_size","u32").declareVariables(p,o)}
      ${i.mainStart()}
      ${i.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${o.offsetToIndices("global_idx")};
      var input_indices: ${p.type.indices};
      for (var i = 0; i < ${n.length}; i++) {
        let input_dim_i = ${p.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${o.indicesGet("output_indices","i")}  % input_dim_i;

        ${p.indicesSet("input_indices","i","input_dim_value")}
      }
      ${o.setByOffset("global_idx",p.getByIndices("input_indices"))}
    }`;return{name:"Tile",shaderCache:{hint:`${s}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:l,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:[{type:12,data:u},...W(e[0].dims,l)]}),getShaderSource:r}},O0=e=>{fh(e.inputs),e.compute(mh(e.inputs),{inputs:[0]})}}),bh,yh,E0,m2=I(()=>{"use strict";K(),Z(),J(),bh=(e,t,n,s,l)=>{let u=V("output_data",l,n.length,4),d=A("a_data",t[1].dataType,t[1].dims.length,4),p=A("b_data",t[2].dataType,t[2].dims.length,4),o=A("c_data",t[0].dataType,t[0].dims.length,4),r,i=(a,c,h)=>`select(${c}, ${a}, ${h})`;if(!s)r=u.setByOffset("global_idx",i(d.getByOffset("global_idx"),p.getByOffset("global_idx"),o.getByOffset("global_idx")));else{let a=(c,h,f="")=>{let g=`a_data[index_a${h}][component_a${h}]`,b=`b_data[index_b${h}][component_b${h}]`,y=`bool(c_data[index_c${h}] & (0xffu << (component_c${h} * 8)))`;return`
            let output_indices${h} = ${u.offsetToIndices(`global_idx * 4u + ${h}u`)};
            let offset_a${h} = ${d.broadcastedIndicesToOffset(`output_indices${h}`,u)};
            let offset_b${h} = ${p.broadcastedIndicesToOffset(`output_indices${h}`,u)};
            let offset_c${h} = ${o.broadcastedIndicesToOffset(`output_indices${h}`,u)};
            let index_a${h} = offset_a${h} / 4u;
            let index_b${h} = offset_b${h} / 4u;
            let index_c${h} = offset_c${h} / 4u;
            let component_a${h} = offset_a${h} % 4u;
            let component_b${h} = offset_b${h} % 4u;
            let component_c${h} = offset_c${h} % 4u;
            ${c}[${h}] = ${f}(${i(g,b,y)});
          `};l===9?r=`
            var data = vec4<u32>(0);
            ${a("data",0,"u32")}
            ${a("data",1,"u32")}
            ${a("data",2,"u32")}
            ${a("data",3,"u32")}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:r=`
            ${a("output_data[global_idx]",0)}
            ${a("output_data[global_idx]",1)}
            ${a("output_data[global_idx]",2)}
            ${a("output_data[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(o,d,p,u)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${r}
      }`},yh=e=>{let t=e[1].dims,n=e[2].dims,s=e[0].dims,l=e[1].dataType,u=!(E.areEqual(t,n)&&E.areEqual(n,s)),d=t,p=E.size(t);if(u){let r=$r.calcShape($r.calcShape(t,n,!1),s,!1);if(!r)throw new Error("Can't perform where op on the given tensors");d=r,p=E.size(d)}let o=Math.ceil(p/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:r=>bh(r,e,d,u,l),getRunData:()=>({outputs:[{dims:d,dataType:l}],dispatchGroup:{x:Math.ceil(p/64/4)},programUniforms:[{type:12,data:o},...W(s,t,n,d)]})}},E0=e=>{e.compute(yh(e.inputs))}}),P0,b2=I(()=>{"use strict";Ax(),ps(),kx(),Dx(),zx(),Nx(),Cx(),Fx(),Vx(),Ux(),qx(),Gx(),Hx(),Wx(),Kx(),Xx(),Zx(),Jx(),Qx(),Yx(),e2(),t2(),r2(),n2(),i2(),o2(),K_(),a2(),s2(),u2(),l2(),d2(),ds(),p2(),Y_(),c2(),h2(),f2(),J_(),g2(),jt(),cs(),m2(),P0=new Map([["Abs",[_y]],["Acos",[vy]],["Acosh",[wy]],["Add",[r_]],["ArgMax",[gy,Aa]],["ArgMin",[fy,Aa]],["Asin",[xy]],["Asinh",[$y]],["Atan",[Ty]],["Atanh",[Iy]],["Attention",[my]],["AveragePool",[u0,s0]],["BatchNormalization",[by]],["BiasAdd",[yy]],["BiasSplitGelu",[t_]],["Cast",[Oy,Sy]],["Ceil",[Py]],["Clip",[Ey]],["Concat",[c_,h_]],["Conv",[Ra,Ca]],["ConvTranspose",[$_,x_]],["Cos",[Ay]],["Cosh",[ky]],["CumSum",[T_,I_]],["DepthToSpace",[S_,O_]],["DequantizeLinear",[g0,m0]],["DFT",[E_,P_]],["Div",[n_]],["Einsum",[A_,k_]],["Elu",[Dy,Yr]],["Equal",[i_]],["Erf",[zy]],["Exp",[Ny]],["Expand",[D_]],["FastGelu",[z_]],["Floor",[Cy]],["FusedConv",[Ra,Ca]],["Gather",[C_,N_]],["GatherElements",[L_,F_]],["GatherBlockQuantized",[j_,M_]],["GatherND",[R_,B_]],["Gelu",[Ry]],["Gemm",[U_,V_]],["GlobalAveragePool",[d0,l0]],["GlobalMaxPool",[f0,h0]],["Greater",[u_]],["GreaterOrEqual",[d_]],["GridSample",[q_,G_]],["GroupQueryAttention",[e0]],["HardSigmoid",[qy,Uy]],["HardSwish",[Gy]],["InstanceNormalization",[t0]],["LayerNormalization",[r0]],["LeakyRelu",[By,Yr]],["Less",[l_]],["LessOrEqual",[p_]],["Log",[Yy]],["MatMul",[n0]],["MatMulNBits",[i0,o0]],["MaxPool",[p0,c0]],["Mul",[o_]],["MultiHeadAttention",[W_,H_]],["Neg",[My]],["Not",[jy]],["Pad",[a0]],["Pow",[a_]],["QuickGelu",[e_,Yr]],["Range",[b0]],["Reciprocal",[Fy]],["ReduceMin",[ly]],["ReduceMean",[iy]],["ReduceMax",[uy]],["ReduceSum",[py]],["ReduceProd",[dy]],["ReduceL1",[oy]],["ReduceL2",[ay]],["ReduceLogSum",[hy]],["ReduceLogSumExp",[sy]],["ReduceSumSquare",[cy]],["Relu",[Ly]],["Resize",[v0,w0]],["RotaryEmbedding",[Q_]],["ScatterND",[_0,y0]],["Sigmoid",[Vy]],["Sin",[Hy]],["Sinh",[Wy]],["Slice",[$0,T0]],["SkipLayerNormalization",[x0]],["Split",[X_,Z_]],["Sqrt",[Ky]],["Softmax",[I0,S0]],["Sub",[s_]],["Tan",[Xy]],["Tanh",[Zy]],["ThresholdedRelu",[Qy,Yr]],["Tile",[O0]],["Transpose",[Hb,Wb]],["Where",[E0]]])}),A0,y2=I(()=>{"use strict";Ce(),_t(),J(),A0=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,n,s,l){st(e.programInfo.name);let u=this.backend.device,d=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let p=[];for(let r of t)p.push({binding:p.length,resource:{buffer:r.buffer}});for(let r of n)p.push({binding:p.length,resource:{buffer:r.buffer}});l&&p.push({binding:p.length,resource:l});let o=u.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:p,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let r={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:o,dispatchGroup:s};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(r)}d.setPipeline(e.computePipeline),d.setBindGroup(0,o),d.dispatchWorkgroups(...s),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),Qe(e.programInfo.name)}dispose(){}build(e,t){st(e.name);let n=this.backend.device,s=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"}].forEach(r=>{n.features.has(r.feature)&&s.push(`enable ${r.extension};`)});let l=Gb(t,this.backend.device.limits),u=e.getShaderSource(l),d=`${s.join(`
`)}
${l.additionalImplementations}
${u}`,p=n.createShaderModule({code:d,label:e.name});ie("verbose",()=>`[WebGPU] ${e.name} shader code: ${d}`);let o=n.createComputePipeline({compute:{module:p,entryPoint:"main"},layout:"auto",label:e.name});return Qe(e.name),{programInfo:e,computePipeline:o,uniformVariablesInfo:l.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,n=typeof e=="number"?1:e.y||1,s=typeof e=="number"?1:e.z||1,l=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=l&&n<=l&&s<=l)return[t,n,s];let u=t*n*s,d=Math.ceil(Math.sqrt(u));if(d>l){if(d=Math.ceil(Math.cbrt(u)),d>l)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[d,d,d]}else return[d,d,1]}}}),k0={};Ir(k0,{WebGpuBackend:()=>D0});var _h,vh,wh,D0,_2=I(()=>{"use strict";Ce(),K(),_t(),Fb(),Ex(),b2(),y2(),_h=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let n=[];for(let s=0;s<e.length;++s){let l=e[s].dataType;switch(t[s]){case"none":{n.push("");break}case"type":{n.push(`${l}`);break}case"rank":{let u=e[s].dims.length;n.push(`${l};${u}`);break}case"dims":{let u=e[s].dims.join(",");n.push(`${l};${u}`);break}default:throw new Error(`unsupported input dependency: ${t[s]}`)}}return n.join("|")},vh=(e,t,n)=>{let s=e.name;return e.shaderCache?.hint&&(s+="["+e.shaderCache.hint+"]"),s+=":"+n+`:${_h(t,e.shaderCache?.inputDependencies??new Array(t.length).fill("dims"))}`,s},wh=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},D0=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let n=[],s={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:n},l=p=>t.features.has(p)&&n.push(p)&&!0;l("chromium-experimental-timestamp-query-inside-passes")||l("timestamp-query"),l("shader-f16"),l("subgroups"),this.device=await t.requestDevice(s);let u=t,d=t.info??(typeof u.requestAdapterInfo=="function"?await u.requestAdapterInfo():void 0);this.adapterInfo=new wh(d),this.gpuDataManager=Ub(this),this.programManager=new A0(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,as(e.logLevel,!!e.debug),this.device.onuncapturederror=p=>{p.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${p.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!0}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose(),this.device&&this.env?.webgpu&&this.device.lost.then(()=>{delete this.env.webgpu.device})}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;st(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{let t=new BigUint64Array(e.getMappedRange()),n=this.pendingQueries.get(e);for(let s=0;s<t.length/2;s++){let l=n[s],u=l.kernelId,d=this.kernels.get(u),p=d.kernelType,o=d.kernelName,r=l.programName,i=l.inputTensorViews,a=l.outputTensorViews,c=t[s*2],h=t[s*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=c);let f=Number(c-this.queryTimeBase),g=Number(h-this.queryTimeBase);if(!Number.isSafeInteger(f)||!Number.isSafeInteger(g))throw new RangeError("incorrect timestamp range");if(this.env.webgpu.profiling?.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:i.map(b=>({dims:b.dims,dataType:bt(b.dataType)})),outputsMetadata:a.map(b=>({dims:b.dims,dataType:bt(b.dataType)})),kernelId:u,kernelType:p,kernelName:o,programName:r,startTime:f,endTime:g});else{let b="";i.forEach((m,v)=>{b+=`input[${v}]: [${m.dims}] | ${bt(m.dataType)}, `});let y="";a.forEach((m,v)=>{y+=`output[${v}]: [${m.dims}] | ${bt(m.dataType)}, `}),console.log(`[profiling] kernel "${u}|${p}|${o}|${r}" ${b}${y}start time: ${f} ns, execution time: ${g-f} ns`)}sn("GPU",`${r}::${c}::${h}`)}e.unmap(),this.pendingQueries.delete(e)}),Qe()}run(e,t,n,s,l,u){st(e.name);let d=[];for(let m=0;m<t.length;++m){let v=t[m].data;if(v===0)continue;let w=this.gpuDataManager.get(v);if(!w)throw new Error(`no GPU data for input: ${v}`);d.push(w)}let{outputs:p,dispatchGroup:o,programUniforms:r}=e.getRunData(t),i=n.length===0?p.map((m,v)=>v):n;if(i.length!==p.length)throw new Error(`Output size ${i.length} must be equal to ${p.length}.`);let a=[],c=[];for(let m=0;m<p.length;++m){if(!Number.isInteger(i[m])||i[m]<-3||i[m]>=u)throw new Error(`Invalid output index: ${i[m]}`);if(i[m]===-3)continue;let v=i[m]===-1,w=i[m]===-2,x=v||w?l(p[m].dataType,p[m].dims):s(i[m],p[m].dataType,p[m].dims);if(a.push(x),x.data===0)continue;let $=this.gpuDataManager.get(x.data);if(!$)throw new Error(`no GPU data for output: ${x.data}`);if(v&&this.temporaryData.push($),w){let T=this.kernelPersistentData.get(this.currentKernelId);T||(T=[],this.kernelPersistentData.set(this.currentKernelId,T)),T.push($)}c.push($)}if(d.length!==t.length||c.length!==a.length){if(c.length===0)return Qe(e.name),a;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let h;if(r){let m=0,v=[];r.forEach(T=>{let P=typeof T.data=="number"?[T.data]:T.data;if(P.length===0)return;let D=T.type===10?2:4,R,X;T.type===10?(X=P.length>4?16:P.length>2?8:P.length*D,R=P.length>4?16:D*P.length):(X=P.length<=2?P.length*D:16,R=16),m=Math.ceil(m/X)*X,v.push(m);let j=T.type===10?8:4;m+=P.length>4?Math.ceil(P.length/j)*R:P.length*D});let w=16;m=Math.ceil(m/w)*w;let x=new ArrayBuffer(m);r.forEach((T,P)=>{let D=v[P],R=typeof T.data=="number"?[T.data]:T.data;if(T.type===6)new Int32Array(x,D,R.length).set(R);else if(T.type===12)new Uint32Array(x,D,R.length).set(R);else if(T.type===10)new Uint16Array(x,D,R.length).set(R);else if(T.type===1)new Float32Array(x,D,R.length).set(R);else throw new Error(`Unsupported uniform type: ${bt(T.type)}`)});let $=this.gpuDataManager.create(m,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer($.buffer,0,x,0,m),this.gpuDataManager.release($.id),h={offset:0,size:m,buffer:$.buffer}}let f=this.programManager.normalizeDispatchGroupSize(o),g=f[1]===1&&f[2]===1,b=vh(e,t,g),y=this.programManager.getArtifact(b);if(y||(y=this.programManager.build(e,f),this.programManager.setArtifact(b,y),ie("info",()=>`[artifact] key: ${b}, programName: ${e.name}`)),r&&y.uniformVariablesInfo){if(r.length!==y.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${y.uniformVariablesInfo.length}, got ${r.length} in program "${y.programInfo.name}".`);for(let m=0;m<r.length;m++){let v=r[m],w=v.type,x=typeof v.data=="number"?1:v.data.length,[$,T]=y.uniformVariablesInfo[m];if(w!==$||x!==T)throw new Error(`Uniform variable ${m} mismatch: expect type ${$} with size ${T}, got type ${w} with size ${x} in program "${y.programInfo.name}".`)}}if(ie("info",()=>`[ProgramManager] run "${e.name}" (key=${b}) with ${f[0]}x${f[1]}x${f[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let m={kernelId:this.currentKernelId,programName:y.programInfo.name,inputTensorViews:t,outputTensorViews:a};this.pendingKernels.push(m),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push(m)}return this.programManager.run(y,d,c,f,h),Qe(e.name),a}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,n,s){let l=P0.get(e);if(!l)throw new Error(`kernel not implemented: ${e}`);let u={kernelType:e,kernelName:s,kernelEntry:l[0],attributes:[l[1],n]};this.kernels.set(t,u)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let n of t)this.gpuDataManager.release(n.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,n){let s=this.kernels.get(e);if(!s)throw new Error(`kernel not created: ${e}`);let l=s.kernelType,u=s.kernelName,d=s.kernelEntry,p=s.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${l}] ${u}" is not allowed to be called recursively`);this.currentKernelId=e,p[0]&&(p[1]=p[0](p[1]),p[0]=void 0),ie("info",()=>`[WebGPU] Start to run kernel "[${l}] ${u}"...`);let o=this.env.debug;this.temporaryData=[];try{return o&&this.device.pushErrorScope("validation"),d(t,p[1]),0}catch(r){return n.push(Promise.resolve(`[WebGPU] Kernel "[${l}] ${u}" failed. ${r}`)),1}finally{o&&n.push(this.device.popErrorScope().then(r=>r?`GPU validation error for kernel "[${l}] ${u}": ${r.message}`:null));for(let r of this.temporaryData)this.gpuDataManager.release(r.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,n,s){let l=this.sessionExternalDataMapping.get(e);l||(l=new Map,this.sessionExternalDataMapping.set(e,l));let u=l.get(t),d=this.gpuDataManager.registerExternalBuffer(n,s,u);return l.set(t,[d,n]),d}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(n=>this.gpuDataManager.unregisterExternalBuffer(n[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,n){return async()=>{let s=await Oa(this,e,t);return ss(s.buffer,n)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){this.queryType="none",(this.env.webgpu.profiling?.mode==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){ie("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){ie("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){ie("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),n=e.length;this.pendingKernels=[];for(let s=0;s<n;s++){let l=this.getComputePassEncoder(),u=e[s];this.writeTimestamp(this.pendingDispatchNumber*2),l.setPipeline(u.computePipeline),l.setBindGroup(0,u.bindGroup),l.dispatchWorkgroups(...u.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[s]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),z0={};Ir(z0,{init:()=>N0});var Dn,xh,N0,v2=I(()=>{"use strict";K(),_t(),Z(),Ox(),Dn=class C0{constructor(t,n,s,l){this.module=t,this.dataType=n,this.data=s,this.dims=l}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=E.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=E.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=E.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=E.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(E.size(t)!==E.size(this.dims))throw new Error("Invalid new shape");return new C0(this.module,this.dataType,this.data,t)}},xh=class{constructor(e,t,n){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo;let s=e.PTR_SIZE,l=n/e.PTR_SIZE,u=s===4?"i32":"i64";this.opKernelContext=Number(e.getValue(s*l++,u));let d=Number(e.getValue(s*l++,u));this.outputCount=Number(e.getValue(s*l++,u)),this.customDataOffset=Number(e.getValue(s*l++,"*")),this.customDataSize=Number(e.getValue(s*l++,u));let p=[];for(let o=0;o<d;o++){let r=Number(e.getValue(s*l++,u)),i=Number(e.getValue(s*l++,"*")),a=Number(e.getValue(s*l++,u)),c=[];for(let h=0;h<a;h++)c.push(Number(e.getValue(s*l++,u)));p.push(new Dn(e,r,i,c))}this.inputs=p}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){let n=t?.inputs?.map(d=>typeof d=="number"?this.inputs[d]:d)??this.inputs,s=t?.outputs??[],l=(d,p,o)=>new Dn(this.module,p,this.output(d,o),o),u=(d,p)=>{let o=sr(d,p);if(!o)throw new Error(`Unsupported data type: ${d}`);let r=o>0?this.backend.gpuDataManager.create(o).id:0;return new Dn(this.module,d,r,p)};return this.backend.run(e,n,s,l,u,this.outputCount)}output(e,t){let n=this.module.stackSave();try{let s=this.module.PTR_SIZE,l=s===4?"i32":"i64",u=this.module.stackAlloc((1+t.length)*s);this.module.setValue(u,t.length,l);for(let d=0;d<t.length;d++)this.module.setValue(u+s*(d+1),t[d],l);return this.module._JsepOutput(this.opKernelContext,e,u)}catch(s){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${s}`)}finally{this.module.stackRestore(n)}}},N0=async(e,t,n,s)=>{let l=t.jsepInit;if(!l)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let u=(_2(),cn(k0)).WebGpuBackend,d=new u;await d.initialize(n,s),l("webgpu",[d,p=>d.alloc(Number(p)),p=>d.free(p),(p,o,r,i=!1)=>{if(i)ie("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(p)}, dst=${Number(o)}, size=${Number(r)}`),d.memcpy(Number(p),Number(o));else{ie("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(p)}, gpuDataId=${Number(o)}, size=${Number(r)}`);let a=t.HEAPU8.subarray(Number(p>>>0),Number(p>>>0)+Number(r));d.upload(Number(o),a)}},async(p,o,r)=>{ie("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${p}, dataOffset=${o}, size=${r}`),await d.download(Number(p),()=>t.HEAPU8.subarray(Number(o)>>>0,Number(o+r)>>>0))},(p,o,r)=>d.createKernel(p,Number(o),r,t.UTF8ToString(t._JsepGetNodeName(Number(o)))),p=>d.releaseKernel(p),(p,o,r,i)=>{ie("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${r}, kernel=${p}, contextDataOffset=${o}`);let a=new xh(t,d,Number(o));return d.computeKernel(Number(p),a,i)},()=>d.captureBegin(),()=>d.captureEnd(),()=>d.replay()])}else{let u=new Vb(n);l("webnn",[u,()=>u.reserveTensorId(),d=>u.releaseTensorId(d),async(d,p,o,r,i)=>u.ensureTensor(d,p,o,r,i),(d,p)=>{u.uploadTensor(d,p)},async(d,p)=>u.downloadTensor(d,p),(d,p)=>u.registerMLContext(d,p),!!n.trace])}}}),$h,ys,_s,$t,Th,ko,Kn,vs,ws,Do,xs,$s,Ts,R0=I(()=>{"use strict";Ce(),Tx(),Ix(),K(),hr(),rs(),Rb(),$h=(e,t)=>{ye()._OrtInit(e,t)!==0&&ce("Can't initialize onnxruntime.")},ys=async e=>{$h(e.wasm.numThreads,Un(e.logLevel))},_s=async(e,t)=>{ye().asyncInit?.();let n=e.webgpu.adapter;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");if(n){if(typeof n.limits!="object"||typeof n.features!="object"||typeof n.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let s=e.webgpu.powerPreference;if(s!==void 0&&s!=="low-power"&&s!=="high-performance")throw new Error(`Invalid powerPreference setting: "${s}"`);let l=e.webgpu.forceFallbackAdapter;if(l!==void 0&&typeof l!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${l}"`);if(n=await navigator.gpu.requestAdapter({powerPreference:s,forceFallbackAdapter:l}),!n)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}}if(t==="webnn"&&(typeof navigator>"u"||!navigator.ml))throw new Error("WebNN is not supported in current environment");{let s=(v2(),cn(z0)).init;t==="webgpu"&&await s("webgpu",ye(),e,n),t==="webnn"&&await s("webnn",ye(),e)}},$t=new Map,Th=e=>{let t=ye(),n=t.stackSave();try{let s=t.PTR_SIZE,l=t.stackAlloc(2*s);t._OrtGetInputOutputCount(e,l,l+s)!==0&&ce("Can't get session input/output count.");let u=s===4?"i32":"i64";return[Number(t.getValue(l,u)),Number(t.getValue(l+s,u))]}finally{t.stackRestore(n)}},ko=(e,t)=>{let n=ye(),s=n.stackSave(),l=0;try{let u=n.PTR_SIZE,d=n.stackAlloc(2*u);n._OrtGetInputOutputMetadata(e,t,d,d+u)!==0&&ce("Can't get session input/output metadata.");let p=Number(n.getValue(d,"*"));l=Number(n.getValue(d+u,"*"));let o=n.HEAP32[l/4];if(o===0)return[p,0];let r=n.HEAPU32[l/4+1],i=[];for(let a=0;a<r;a++){let c=Number(n.getValue(l+8+a*u,"*"));i.push(c!==0?n.UTF8ToString(c):Number(n.getValue(l+8+(a+r)*u,"*")))}return[p,o,i]}finally{n.stackRestore(s),l!==0&&n._OrtFree(l)}},Kn=e=>{let t=ye(),n=t._malloc(e.byteLength);if(n===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,n),[n,e.byteLength]},vs=async(e,t)=>{let n,s,l=ye();Array.isArray(e)?[n,s]=e:e.buffer===l.HEAPU8.buffer?[n,s]=[e.byteOffset,e.byteLength]:[n,s]=Kn(e);let u=0,d=0,p=0,o=[],r=[],i=[];try{if([d,o]=await Cb(t),t?.externalData&&l.mountExternalData){let w=[];for(let x of t.externalData){let $=typeof x=="string"?x:x.path,T=typeof x=="string"?x:x.data;w.push(os(T).then(P=>{l.mountExternalData($,P)}))}await Promise.all(w)}for(let w of t?.executionProviders??[])if((typeof w=="string"?w:w.name)==="webnn"){if(l.shouldTransferToMLTensor=!1,typeof w!="string"){let x=w,$=x?.context,T=x?.gpuDevice,P=x?.deviceType,D=x?.powerPreference;$?l.currentContext=$:T?l.currentContext=await l.webnnCreateMLContext(T):l.currentContext=await l.webnnCreateMLContext({deviceType:P,powerPreference:D})}else l.currentContext=await l.webnnCreateMLContext();break}u=await l._OrtCreateSession(n,s,d),l.webgpuOnCreateSession?.(u),u===0&&ce("Can't create a session."),l.jsepOnCreateSession?.(),l.currentContext&&(l.webnnRegisterMLContext(u,l.currentContext),l.currentContext=void 0,l.shouldTransferToMLTensor=!0);let[a,c]=Th(u),h=!!t?.enableGraphCapture,f=[],g=[],b=[],y=[],m=[];for(let w=0;w<a;w++){let[x,$,T]=ko(u,w);x===0&&ce("Can't get an input name."),r.push(x);let P=l.UTF8ToString(x);f.push(P),b.push($===0?{name:P,isTensor:!1}:{name:P,isTensor:!0,type:bt($),shape:T})}for(let w=0;w<c;w++){let[x,$,T]=ko(u,w+a);x===0&&ce("Can't get an output name."),i.push(x);let P=l.UTF8ToString(x);g.push(P),y.push($===0?{name:P,isTensor:!1}:{name:P,isTensor:!0,type:bt($),shape:T});{if(h&&t?.preferredOutputLocation===void 0){m.push("gpu-buffer");continue}let D=typeof t?.preferredOutputLocation=="string"?t.preferredOutputLocation:t?.preferredOutputLocation?.[P]??"cpu",R=l.webnnIsGraphOutput;if(D==="cpu"&&R&&R(u,P)){m.push("ml-tensor-cpu-output");continue}if(D!=="cpu"&&D!=="cpu-pinned"&&D!=="gpu-buffer"&&D!=="ml-tensor")throw new Error(`Not supported preferred output location: ${D}.`);if(h&&D!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${D}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);m.push(D)}}let v=null;return m.some(w=>w==="gpu-buffer"||w==="ml-tensor"||w==="ml-tensor-cpu-output")&&(p=l._OrtCreateBinding(u),p===0&&ce("Can't create IO binding."),v={handle:p,outputPreferredLocations:m,outputPreferredLocationsEncoded:m.map(w=>w==="ml-tensor-cpu-output"?"ml-tensor":w).map(w=>Sa(w))}),$t.set(u,[u,r,i,v,h,!1]),[u,f,g,b,y]}catch(a){throw r.forEach(c=>l._OrtFree(c)),i.forEach(c=>l._OrtFree(c)),p!==0&&l._OrtReleaseBinding(p)!==0&&ce("Can't release IO binding."),u!==0&&l._OrtReleaseSession(u)!==0&&ce("Can't release session."),a}finally{l._free(n),d!==0&&l._OrtReleaseSessionOptions(d)!==0&&ce("Can't release session options."),o.forEach(a=>l._free(a)),l.unmountExternalData?.()}},ws=e=>{let t=ye(),n=$t.get(e);if(!n)throw new Error(`cannot release session. invalid session id: ${e}`);let[s,l,u,d,p]=n;d&&(p&&t._OrtClearBoundOutputs(d.handle)!==0&&ce("Can't clear bound outputs."),t._OrtReleaseBinding(d.handle)!==0&&ce("Can't release IO binding.")),t.jsepOnReleaseSession?.(e),t.webnnOnReleaseSession?.(e),t.webgpuOnReleaseSession?.(e),l.forEach(o=>t._OrtFree(o)),u.forEach(o=>t._OrtFree(o)),t._OrtReleaseSession(s)!==0&&ce("Can't release session."),$t.delete(e)},Do=async(e,t,n,s,l,u,d=!1)=>{if(!e){t.push(0);return}let p=ye(),o=p.PTR_SIZE,r=e[0],i=e[1],a=e[3],c=a,h,f;if(r==="string"&&(a==="gpu-buffer"||a==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(d&&a!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${u} when enableGraphCapture is true.`);if(a==="gpu-buffer"){let y=e[2].gpuBuffer;f=sr(ar(r),i);{let m=p.jsepRegisterBuffer;if(!m)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');h=m(s,u,y,f)}}else if(a==="ml-tensor"){let y=e[2].mlTensor;f=sr(ar(r),i);let m=p.webnnRegisterMLTensor;if(!m)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');h=m(s,y,ar(r),i)}else{let y=e[2];if(Array.isArray(y)){f=o*y.length,h=p._malloc(f),n.push(h);for(let m=0;m<y.length;m++){if(typeof y[m]!="string")throw new TypeError(`tensor data at index ${m} is not a string`);p.setValue(h+m*o,at(y[m],n),"*")}}else{let m=p.webnnIsGraphInput,v=p.webnnIsGraphOutput;if(r!=="string"&&m&&v){let w=p.UTF8ToString(l);if(m(s,w)||v(s,w)){let x=ar(r);f=sr(x,i),c="ml-tensor";let $=p.webnnCreateTemporaryTensor,T=p.webnnUploadTensor;if(!$||!T)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let P=await $(s,x,i);T(P,new Uint8Array(y.buffer,y.byteOffset,y.byteLength)),h=P}else f=y.byteLength,h=p._malloc(f),n.push(h),p.HEAPU8.set(new Uint8Array(y.buffer,y.byteOffset,f),h)}else f=y.byteLength,h=p._malloc(f),n.push(h),p.HEAPU8.set(new Uint8Array(y.buffer,y.byteOffset,f),h)}}let g=p.stackSave(),b=p.stackAlloc(4*i.length);try{i.forEach((m,v)=>p.setValue(b+v*o,m,o===4?"i32":"i64"));let y=p._OrtCreateTensor(ar(r),h,f,b,i.length,Sa(c));y===0&&ce(`Can't create tensor for input/output. session=${s}, index=${u}.`),t.push(y)}finally{p.stackRestore(g)}},xs=async(e,t,n,s,l,u)=>{let d=ye(),p=d.PTR_SIZE,o=$t.get(e);if(!o)throw new Error(`cannot run inference. invalid session id: ${e}`);let r=o[0],i=o[1],a=o[2],c=o[3],h=o[4],f=o[5],g=t.length,b=s.length,y=0,m=[],v=[],w=[],x=[],$=[],T=d.stackSave(),P=d.stackAlloc(g*p),D=d.stackAlloc(g*p),R=d.stackAlloc(b*p),X=d.stackAlloc(b*p);try{[y,m]=Nb(u),zt("wasm prepareInputOutputTensor");for(let _=0;_<g;_++)await Do(n[_],v,x,e,i[t[_]],t[_],h);for(let _=0;_<b;_++)await Do(l[_],w,x,e,a[s[_]],g+s[_],h);Nt("wasm prepareInputOutputTensor");for(let _=0;_<g;_++)d.setValue(P+_*p,v[_],"*"),d.setValue(D+_*p,i[t[_]],"*");for(let _=0;_<b;_++)d.setValue(R+_*p,w[_],"*"),d.setValue(X+_*p,a[s[_]],"*");if(c&&!f){let{handle:_,outputPreferredLocations:O,outputPreferredLocationsEncoded:N}=c;if(i.length!==g)throw new Error(`input count from feeds (${g}) is expected to be always equal to model's input count (${i.length}).`);zt("wasm bindInputsOutputs");for(let L=0;L<g;L++){let M=t[L];await d._OrtBindInput(_,i[M],v[L])!==0&&ce(`Can't bind input[${L}] for session=${e}.`)}for(let L=0;L<b;L++){let M=s[L];l[L]?.[3]?($.push(w[L]),d._OrtBindOutput(_,a[M],w[L],0)!==0&&ce(`Can't bind pre-allocated output[${L}] for session=${e}.`)):d._OrtBindOutput(_,a[M],0,N[M])!==0&&ce(`Can't bind output[${L}] to ${O[L]} for session=${e}.`)}Nt("wasm bindInputsOutputs"),$t.set(e,[r,i,a,c,h,!0])}d.jsepOnRunStart?.(r),d.webnnOnRunStart?.(r);let j;c?j=await d._OrtRunWithBinding(r,c.handle,b,R,y):j=await d._OrtRun(r,D,P,g,X,b,R,y),j!==0&&ce("failed to call OrtRun().");let S=[],ne=[];zt("wasm ProcessOutputTensor");for(let _=0;_<b;_++){let O=Number(d.getValue(R+_*p,"*"));if(O===w[_]||$.includes(w[_])){S.push(l[_]),O!==w[_]&&d._OrtReleaseTensor(O)!==0&&ce("Can't release tensor.");continue}let N=d.stackSave(),L=d.stackAlloc(4*p),M=!1,G,k=0;try{d._OrtGetTensorData(O,L,L+p,L+2*p,L+3*p)!==0&&ce(`Can't access output tensor data on index ${_}.`);let U=p===4?"i32":"i64",B=Number(d.getValue(L,U));k=d.getValue(L+p,"*");let C=d.getValue(L+p*2,"*"),ge=Number(d.getValue(L+p*3,U)),de=[];for(let be=0;be<ge;be++)de.push(Number(d.getValue(C+be*p,U)));d._OrtFree(C)!==0&&ce("Can't free memory for tensor dims.");let oe=de.reduce((be,Se)=>be*Se,1);G=bt(B);let Oe=c?.outputPreferredLocations[s[_]];if(G==="string"){if(Oe==="gpu-buffer"||Oe==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let be=[];for(let Se=0;Se<oe;Se++){let ht=d.getValue(k+Se*p,"*"),K0=d.getValue(k+(Se+1)*p,"*"),X0=Se===oe-1?void 0:K0-ht;be.push(d.UTF8ToString(ht,X0))}S.push([G,de,be,"cpu"])}else if(Oe==="gpu-buffer"&&oe>0){let be=d.jsepGetBuffer;if(!be)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let Se=be(k),ht=sr(B,oe);if(ht===void 0||!ns(G))throw new Error(`Unsupported data type: ${G}`);M=!0,S.push([G,de,{gpuBuffer:Se,download:d.jsepCreateDownloader(Se,ht,G),dispose:()=>{d._OrtReleaseTensor(O)!==0&&ce("Can't release tensor.")}},"gpu-buffer"])}else if(Oe==="ml-tensor"&&oe>0){let be=d.webnnEnsureTensor,Se=d.webnnIsGraphInputOutputTypeSupported;if(!be||!Se)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(sr(B,oe)===void 0||!is(G))throw new Error(`Unsupported data type: ${G}`);if(!Se(e,G,!1))throw new Error(`preferredLocation "ml-tensor" for ${G} output is not supported by current WebNN Context.`);let ht=await be(e,k,B,de,!1);M=!0,S.push([G,de,{mlTensor:ht,download:d.webnnCreateMLTensorDownloader(k,G),dispose:()=>{d.webnnReleaseTensorId(k),d._OrtReleaseTensor(O)}},"ml-tensor"])}else if(Oe==="ml-tensor-cpu-output"&&oe>0){let be=d.webnnCreateMLTensorDownloader(k,G)(),Se=S.length;M=!0,ne.push((async()=>{let ht=[Se,await be];return d.webnnReleaseTensorId(k),d._OrtReleaseTensor(O),ht})()),S.push([G,de,[],"cpu"])}else{let be=ri(G),Se=new be(oe);new Uint8Array(Se.buffer,Se.byteOffset,Se.byteLength).set(d.HEAPU8.subarray(k,k+Se.byteLength)),S.push([G,de,Se,"cpu"])}}finally{d.stackRestore(N),G==="string"&&k&&d._free(k),M||d._OrtReleaseTensor(O)}}c&&!h&&(d._OrtClearBoundOutputs(c.handle)!==0&&ce("Can't clear bound outputs."),$t.set(e,[r,i,a,c,h,!1]));for(let[_,O]of await Promise.all(ne))S[_][2]=O;return Nt("wasm ProcessOutputTensor"),S}finally{d.webnnOnRunEnd?.(r),d.stackRestore(T),v.forEach(j=>d._OrtReleaseTensor(j)),w.forEach(j=>d._OrtReleaseTensor(j)),x.forEach(j=>d._free(j)),y!==0&&d._OrtReleaseRunOptions(y),m.forEach(j=>d._free(j))}},$s=e=>{let t=ye(),n=$t.get(e);if(!n)throw new Error("invalid session id");let s=n[0],l=t._OrtEndProfiling(s);l===0&&ce("Can't get an profile file name."),t._OrtFree(l)},Ts=e=>{let t=[];for(let n of e){let s=n[2];!Array.isArray(s)&&"buffer"in s&&t.push(s.buffer)}return t}}),Tt,He,gr,Gr,Hr,zn,zo,Nn,qt,Gt,Ih,B0,j0,M0,F0,L0,V0,U0,q0=I(()=>{"use strict";Ce(),R0(),hr(),es(),Tt=()=>!!Y.wasm.proxy&&typeof document<"u",gr=!1,Gr=!1,Hr=!1,Nn=new Map,qt=(e,t)=>{let n=Nn.get(e);n?n.push(t):Nn.set(e,[t])},Gt=()=>{if(gr||!Gr||Hr||!He)throw new Error("worker not ready")},Ih=e=>{switch(e.data.type){case"init-wasm":gr=!1,e.data.err?(Hr=!0,zo[1](e.data.err)):(Gr=!0,zo[0]()),zn&&(URL.revokeObjectURL(zn),zn=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=Nn.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}default:}},B0=async()=>{if(!Gr){if(gr)throw new Error("multiple calls to 'initWasm()' detected.");if(Hr)throw new Error("previous call to 'initWasm()' failed.");if(gr=!0,Tt())return new Promise((e,t)=>{He?.terminate(),Db().then(([n,s])=>{try{He=s,He.onerror=u=>t(u),He.onmessage=Ih,zo=[e,t];let l={type:"init-wasm",in:Y};if(!l.in.wasm.wasmPaths&&n){let u=Ya();u&&(l.in.wasm.wasmPaths=u)}He.postMessage(l),zn=n}catch(l){t(l)}},t)});try{await ts(Y.wasm),await ys(Y),Gr=!0}catch(e){throw Hr=!0,e}finally{gr=!1}}},j0=async e=>{if(Tt())return Gt(),new Promise((t,n)=>{qt("init-ep",[t,n]);let s={type:"init-ep",in:{epName:e,env:Y}};He.postMessage(s)});await _s(Y,e)},M0=async e=>Tt()?(Gt(),new Promise((t,n)=>{qt("copy-from",[t,n]);let s={type:"copy-from",in:{buffer:e}};He.postMessage(s,[e.buffer])})):Kn(e),F0=async(e,t)=>{if(Tt()){if(t?.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return Gt(),new Promise((n,s)=>{qt("create",[n,s]);let l={type:"create",in:{model:e,options:{...t}}},u=[];e instanceof Uint8Array&&u.push(e.buffer),He.postMessage(l,u)})}else return vs(e,t)},L0=async e=>{if(Tt())return Gt(),new Promise((t,n)=>{qt("release",[t,n]);let s={type:"release",in:e};He.postMessage(s)});ws(e)},V0=async(e,t,n,s,l,u)=>{if(Tt()){if(n.some(d=>d[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(l.some(d=>d))throw new Error("pre-allocated output tensor is not supported for proxy.");return Gt(),new Promise((d,p)=>{qt("run",[d,p]);let o=n,r={type:"run",in:{sessionId:e,inputIndices:t,inputs:o,outputIndices:s,options:u}};He.postMessage(r,Ts(o))})}else return xs(e,t,n,s,l,u)},U0=async e=>{if(Tt())return Gt(),new Promise((t,n)=>{qt("end-profiling",[t,n]);let s={type:"end-profiling",in:e};He.postMessage(s)});$s(e)}}),No,Sh,G0,w2=I(()=>{"use strict";Ce(),q0(),K(),Qa(),Rb(),No=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},Sh=e=>{switch(e[3]){case"cpu":return new Je(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!ns(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:n,download:s,dispose:l}=e[2];return Je.fromGpuBuffer(n,{dataType:t,dims:e[1],download:s,dispose:l})}case"ml-tensor":{let t=e[0];if(!is(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:n,download:s,dispose:l}=e[2];return Je.fromMLTensor(n,{dataType:t,dims:e[1],download:s,dispose:l})}default:throw new Error(`invalid data location: ${e[3]}`)}},G0=class{async fetchModelAndCopyToWasmMemory(e){return M0(await os(e))}async loadModel(e,t){st();let n;typeof e=="string"?n=await this.fetchModelAndCopyToWasmMemory(e):n=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await F0(n,t),Qe()}async dispose(){return L0(this.sessionId)}async run(e,t,n){st();let s=[],l=[];Object.entries(e).forEach(a=>{let c=a[0],h=a[1],f=this.inputNames.indexOf(c);if(f===-1)throw new Error(`invalid input '${c}'`);s.push(h),l.push(f)});let u=[],d=[];Object.entries(t).forEach(a=>{let c=a[0],h=a[1],f=this.outputNames.indexOf(c);if(f===-1)throw new Error(`invalid output '${c}'`);u.push(h),d.push(f)});let p=s.map((a,c)=>No(a,()=>`input "${this.inputNames[l[c]]}"`)),o=u.map((a,c)=>a?No(a,()=>`output "${this.outputNames[d[c]]}"`):null),r=await V0(this.sessionId,l,p,d,o,n),i={};for(let a=0;a<r.length;a++)i[this.outputNames[d[a]]]=u[a]??Sh(r[a]);return Qe(),i}startProfiling(){}endProfiling(){U0(this.sessionId)}}}),H0={};Ir(H0,{OnnxruntimeWebAssemblyBackend:()=>Ma,initializeFlags:()=>ja,wasmBackend:()=>W0});var ja,Ma,W0,x2=I(()=>{"use strict";Ce(),q0(),w2(),ja=()=>{(typeof Y.wasm.initTimeout!="number"||Y.wasm.initTimeout<0)&&(Y.wasm.initTimeout=0);let e=Y.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),Y.wasm.simd=!1),typeof Y.wasm.proxy!="boolean"&&(Y.wasm.proxy=!1),typeof Y.wasm.trace!="boolean"&&(Y.wasm.trace=!1),typeof Y.wasm.numThreads!="number"||!Number.isInteger(Y.wasm.numThreads)||Y.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)Y.wasm.numThreads=1;else{let t=typeof navigator>"u"?Co("node:os").cpus().length:navigator.hardwareConcurrency;Y.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},Ma=class{async init(e){ja(),await B0(),await j0(e)}async createInferenceSessionHandler(e,t){let n=new G0;return await n.loadModel(e,t),n}},W0=new Ma});Ce();Ce();Ce();var $2="1.30.0",T2=Hh;{let e=(xx(),cn(Eb)).onnxjsBackend;Dt("webgl",e,-10)}{let e=(x2(),cn(H0)).wasmBackend;Dt("webgpu",e,5),Dt("webnn",e,5),Dt("cpu",e,10),Dt("wasm",e,10)}Object.defineProperty(Y.versions,"web",{value:$2,enumerable:!0});const I2=Object.freeze(Object.defineProperty({__proto__:null,get InferenceSession(){return La},get TRACE(){return sn},get TRACE_EVENT_BEGIN(){return zt},get TRACE_EVENT_END(){return Nt},get TRACE_FUNC_BEGIN(){return st},get TRACE_FUNC_END(){return Qe},get Tensor(){return Je},default:T2,get env(){return Y},get registerBackend(){return Dt}},Symbol.toStringTag,{value:"Module"}));export{I2 as o,Y as r};
