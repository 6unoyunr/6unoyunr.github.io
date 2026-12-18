import{c as s,j as t,r as m}from"./index-CQcBZk3z.js";const M=s("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);const T=s("Github",[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]]);const R=s("Linkedin",[["path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",key:"c2jq9f"}],["rect",{width:"4",height:"12",x:"2",y:"9",key:"mk3on5"}],["circle",{cx:"4",cy:"4",r:"2",key:"bt5ra8"}]]);const j=s("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);const E=s("MapPin",[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]),D=[{title:"Source-Free Domain Adaptation for Remote-Sensing Object Detection Using Low-Confidence Pseudo Labels",authors:"Jin Kim, Junyoung Park, Hyunsung Jang, Namkoo Ha, Kwanghoon Sohn",venue:"IEEE Geoscience and Remote Sensing Letters (GRSL)",year:"2025",type:"Journal",scholarCitationId:"QQVxhyUAAAAJ:d1gkVwhDpl0C",citations:10,link:"https://ieeexplore.ieee.org/abstract/document/10949131",github:"",status:"accepted",conferenceMeta:{key:"GRSL",name:"GRSL",logoSrc:"/logos/grsl.png"}},{title:"Enhancing Source-Free Domain Adaptive Object Detection with Low-Confidence Pseudo Label Distillation",authors:"Ilhoon Yoon, Hyeongjun Kwon, Jin Kim, Junyoung Park, Kwanghoon Sohn",venue:"European Conference on Computer Vision (ECCV)",year:"2024",type:"Conference",scholarCitationId:"QQVxhyUAAAAJ:u5HHmVD_uO8C",citations:52,link:"https://arxiv.org/abs/2407.13524",github:"https://github.com/junia3/LPLD",status:"accepted",conferenceMeta:{key:"ECCV2024",name:"ECCV 2024",logoSrc:"/logos/eccv_2024.png"}},{title:"Layer-wise Auto-Weighting for Non-Stationary Test-Time Adaptation",authors:"Junyoung Park, Jin Kim, Hyeongjun Kwon, Ilhoon Yoon, Kwanghoon Sohn",venue:"IEEE/CVF Winter Conference on Applications of Computer Vision (WACV)",year:"2024",type:"Conference",scholarCitationId:"QQVxhyUAAAAJ:u-x6o8ySG0sC",citations:39,link:"https://arxiv.org/pdf/2311.05858.pdf",github:"https://github.com/junia3/LayerwiseTTA",status:"accepted",conferenceMeta:{key:"WACV2024",name:"WACV 2024",logoSrc:"/logos/wacv_2024.png"}}];function c(e){return{logoLight:`/logos/${e}_light.png`,logoDark:`/logos/${e}_dark.png`}}const d={sbs:{name:"Seoul Broadcasting System (SBS)",...c("sbs"),url:"https://www.sbs.ai.kr/mainEng"},yonsei:{name:"Yonsei University",...c("yonsei"),url:"https://www.yonsei.ac.kr"},lignex1:{name:"LIG Nex1",...c("lignex1"),url:"https://www.lignex1.com"},alchera:{name:"Alchera",...c("alchera"),url:"https://www.alchera.ai",wide:!0}};function f(e){return e.toLowerCase().replace(/\s+/g," ").trim()}function v(e){const n=f(e),i=[];return(n.includes("sbs")||n.includes("seoul broadcasting"))&&i.push(d.sbs),n.includes("yonsei")&&i.push(d.yonsei),(n.includes("lig nex1")||n.includes("lig nex-1")||n.includes("lig nex")||n.includes("lignex1")||n.includes("lignex"))&&i.push(d.lignex1),n.includes("alchera")&&i.push(d.alchera),i}function y(e,n){return e.wide?Math.round(n*2.4):n}const h=({aff:e,size:n,disableLinks:i=!1})=>{const[o,a]=m.useState(!1),[r,l]=m.useState(!1);if(o&&r)return null;const u=y(e,n),g=n,p=t.jsxs("span",{className:"inline-flex shrink-0 items-center justify-center",style:{width:u,height:g},children:[!o&&t.jsx("img",{src:e.logoLight,alt:e.name,width:u,height:g,className:"block h-full w-full object-contain dark:hidden",onError:()=>a(!0),loading:"lazy",decoding:"async"}),!r&&t.jsx("img",{src:e.logoDark,alt:e.name,width:u,height:g,className:"hidden h-full w-full object-contain dark:block",onError:()=>l(!0),loading:"lazy",decoding:"async"})]});return!i&&e.url?t.jsx("a",{href:e.url,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center",children:p}):p},V=({text:e,size:n=18,className:i="",disableLinks:o=!1})=>{const a=v(e);return a.length===0?null:a.length===1?t.jsx("span",{className:`inline-flex items-center ${i}`.trim(),children:t.jsx(h,{aff:a[0],size:n,disableLinks:o})}):t.jsx("span",{className:`inline-flex items-center gap-1 ${i}`.trim(),children:a.map((r,l)=>t.jsxs("span",{className:"inline-flex items-center gap-1",children:[l>0&&t.jsx("span",{className:"text-[10px] font-medium text-foreground/40",children:"×"}),t.jsx(h,{aff:r,size:n,disableLinks:o})]},r.name))})},w=`## Overview
Built scene understanding and multimodal retrieval pipelines for broadcast and digital content. The system segments videos into scenes and indexes multimodal embeddings for vector search across video archives.

## Role
- Organization: **SBS (AI Technology Research Lab)** — AI Research Engineer
- Period: Nov. 2024 – Sep. 2025
- Location: Seoul, Korea

## Key Contributions

### 1) Video processing pipeline
- Improved per-video processing speed by approximately \`15×\` through GPU-optimized decoding and inference.
- Used \`ffmpeg\`, \`decord\`, and \`OpenCV\` for video preprocessing and sampling.
- Tuned batching and inference flow to keep processing stable across longer videos.

### 2) Retrieval system
- Combined scene segmentation, multimodal embeddings, and vector search in the retrieval pipeline.
- Used vector databases to index scene embeddings for retrieval.
- Evaluated retrieval quality through qualitative checks and query/result review.

### 3) System integration
- Integrated AI models with APIs and internal media workflow components.
- Worked with Geminisoft to integrate the system into the News Digital System (NDS), defining API specifications, scene analysis parameters, database schemas, and validation procedures.
- Used local model serving where useful for query normalization and supporting context generation.

## Technical Stack
- Python, PyTorch, FastAPI
- \`ffmpeg\`, \`decord\`, \`OpenCV\`
- Vector search with \`Milvus\`
`,b=`## Overview
Automated subtitle translation for digital content distribution with a multilingual framework that uses scene and audio descriptions, cultural cues, and content metadata.

## Role
- Organization: **SBS (AI Technology Research Lab)** — AI Research Engineer
- Period: Nov. 2024 – Jun. 2026
- Location: Seoul, Korea

## System Design
- Context assembly from scene descriptions, audio descriptions, cultural cues, and internal metadata.
- Memory support for consistent terminology and entity mentions such as character names and branded terms.
- Asynchronous serving pipeline with \`FastAPI\`, \`Celery\`, and \`Redis\`.
- On-premises model serving with \`vLLM\` and locally hosted language models.

## Key Contributions

### 1) Context-aware translation
- Built an LLM/multimodal LLM-based translation framework for subtitle workflows.
- Used scene descriptions, audio descriptions, cultural cues, and internal metadata in prompts.
- Evaluated translation quality in collaboration with Twigfarm through the LetterWorks platform, using quantitative assessments conducted by professional translators.

### 2) Serving and integration
- Deployed an on-premises translation agent using locally hosted language models, \`FastAPI\`, \`Celery\`, \`Redis\`, and \`vLLM\`.
- Added queueing and asynchronous processing for larger subtitle workloads.
- Iterated on the system through translator feedback and qualitative review.

## Impact
- Saved approximately **KRW 100 million annually** by automating subtitle translation for digital distribution.
- Reduced translator-verified word-level error to **under 5%**, less than half the baseline.
`,A=`## Overview
Researched object detection under severe domain shifts, including infrared/night imagery, weather, blur, and compression artifacts. The work focused on efficient adaptation methods for models used outside their original training distribution.

## Affiliation
- Organization: **LIG Nex1 / Yonsei University**
- Period: Apr. 2023 – Aug. 2024
- Location: Seoul, Korea

## Research Focus
- Domain shifts in infrared/night imagery, adverse weather, blur, noise, compression artifacts, and heterogeneous sensors.
- Efficient adaptation for object detection without relying on heavy retraining.
- Remote-sensing and cross-view settings, including drone videos and satellite imagery.

## Key Contributions

### 1) Efficient Test-Time Adaptation (TTA)
- Proposed efficient **layer-wise continual TTA** without heavy distillation (\`WACV 2024\`).
- Prioritized stability and compute efficiency for practical adaptation workflows.

### 2) Source-Free Domain Adaptation (SFDA)
- Designed **low-confidence pseudo-label refinement** to stabilize SFDA (\`ECCV 2024\`).
- Validated robustness under difficult target distributions without requiring source data access.

### 3) Cross-view generalization in remote sensing (SFDA)
- Expanded robustness research beyond ground-view navigation to remote-sensing settings, including drone video and satellite imagery.
- Validated generalization across diverse modalities and viewpoints under domain shifts (\`GRSL\`).

## Outputs
- Contributed to publications at WACV, ECCV, and IEEE GRSL.
`,k=`## Overview
Developed a blur-detection model that improves reliability of face recognition systems in real-world conditions. The focus was to keep the solution lightweight while maintaining strong practical performance.

## Affiliation
- Organization: **Alchera / Yonsei University**  
- Period: Jul. 2022 – Sep. 2022  
- Location: Seoul, Korea  

## Key Contributions
- Built a synthetic blur-generation and labeling pipeline for supervised training.
- Developed a lightweight blur-detection model to filter low-quality inputs and improve recognition robustness.
- Optimized the model for low-latency \`CPU-only\` mobile deployment.

## Impact
- Improved robustness and usability of downstream face recognition by detecting and handling blurred inputs.
- Enabled efficient deployment paths for resource-constrained environments (mobile / edge).`,S=`## Overview
Developed a face retouching plugin for video post-production software. Workflow testing is underway with post-production teams. The retouching model focuses on preserving facial identity, texture, and frame-to-frame consistency.

## Affiliation
- Organization: **SBS (AI Technology Research Lab)**
- Period: Feb. 2026 – Present
- Location: Seoul, Korea

## Key Contributions
- Collaborate with post-production teams to understand face retouching needs and evaluation criteria.
- Built high-quality paired datasets from real face data and synthetic data generated with diffusion models and LoRA priors.
- Trained the retouching model through curriculum learning and dataset bootstrapping.
- Developed training and validation pipelines for iterative model improvement.
- Evaluate visual consistency, identity preservation, and artifact behavior across video frames.

## Paired Dataset Engineering

### Controlled pair generation
- Used latent scheduling to control how retouching attributes and facial texture changes were introduced during generation.
- Applied localized masking so that synthetic changes remained confined to the intended facial regions.
- Used Soft Poisson Blending to integrate generated details with the source face while maintaining natural transitions around edited regions.

### Blemish-only synthesis on real faces
- Designed a synthesis pipeline that adds blemishes to real face datasets while preserving identity, facial structure, skin tone, and non-target details.
- Combined rule-based computer vision and deep-learning-based approaches to design the blemish-only synthesis logic.

### Automated dataset curation
- Automated quality filtering to reject invalid or low-quality pairs and retain reliable supervision at scale.
- Used curriculum learning and dataset bootstrapping to structure training and expand the usable data pool.

## Technical Stack
- PyTorch, diffusion models, LoRA priors
- Latent scheduling, face parsing, localized masking
- Soft Poisson Blending and image/video preprocessing
- Rule-based computer vision and deep-learning-based synthesis
- Automated filtering and variant-wise validation
`,x=`## Overview
Trained a video face re-aging model using generative priors and deployed it for an SBS drama and dating show. The model supports both aging and de-aging while preserving facial identity and temporal consistency.

## Affiliation
- Organization: **SBS (AI Technology Research Lab)**
- Period: Jan. 2025 – Dec. 2025
- Location: Seoul, Korea

## Key Contributions
- Leveraged generative priors to create and curate the training dataset.
- Trained a video face re-aging network with frame-to-frame temporal consistency as a core requirement.
- Built preprocessing, training, and evaluation workflows for continuous facial motion.
- Reviewed consecutive frames to identify flicker and unstable age transformations.
- Supported both aging and de-aging transformations for moving faces in production-oriented workflows.

## Technical Focus
- Generative-prior-based dataset construction
- Video face aging and de-aging
- Temporally consistent network training
- Production-oriented video processing and evaluation

## Demo Notes
The demos pair the original footage with aging and de-aging outputs. Each sample is shown as a continuous clip so temporal behavior can be evaluated across facial expressions and motion.

Production use cases: SBS drama **〈김부장〉** and dating show **〈내남은연애〉**.
`,P=`## Overview
Building a conversational video editor with industry consortium partners. The editor turns natural-language instructions into executable production and post-production workflows for users with different levels of editing expertise.

The design connects internal AI models, on-premises services, and commercial AI APIs through MCP. Multi-agent orchestration preserves multimodal context across edits.

## Affiliation
- Organization: **SBS (AI Technology Research Lab) / Industry Consortia**
- Period: Mar. 2026 – Present
- Location: Seoul, Korea

## Vision and Scope
- Translate natural-language creative intent into precise, executable video editing workflows.
- Support users with different levels of editing expertise while preserving professional control and review.
- Provide a common integration layer for internal models, on-premise infrastructure, and external commercial services.
- Build reusable foundations that can support multiple consortium projects and evolving production requirements.

## Technical Workstreams

### 1) Agentic editing intelligence
- Develop the task-planning and tool-use capabilities of LLM and multimodal LLM agents.
- Interpret video, audio, text, metadata, and user intent as a shared multimodal editing context.
- Convert high-level prompts into verifiable production and post-production operations.

### 2) Video AI model development
- Develop internal AI models for production and post-production editing tasks.
- Evaluate and extend external research models for production-grade use cases.
- Design model evaluation around visual quality, temporal consistency, controllability, latency, and operational reliability.

### 3) Interoperable tool and model integration
- Expose editing capabilities through MCP servers with consistent interfaces and metadata.
- Integrate on-premise models and commercial solution APIs without coupling workflows to a single provider.
- Standardize capability discovery, input and output contracts, execution status, and error handling across tools.

### 4) Multi-agent orchestration
- Coordinate specialized sub-agents for planning, media understanding, editing, validation, and delivery.
- Define delegation, dependency management, recovery, and human-review boundaries for complex editing requests.
- Maintain traceable execution so that users can inspect and refine the resulting workflow.

### 5) Harness and context engineering
- Build the harness that converts user requests into accurate, executable, and recoverable workflows.
- Manage long-running context across source media, creative decisions, tool outputs, edit history, and user feedback.
- Apply validation, observability, permission controls, and failure recovery throughout the editing lifecycle.

## System Direction
The target architecture separates user intent, agent orchestration, editing tools, and model providers. This allows the system to select the most appropriate internal model, on-premise service, or commercial API for each operation while keeping the user experience and workflow representation consistent.

## Current Phase
The project has been in active development since March 2026. Current work includes building conversational editing workflows, designing MCP and multi-agent integration, and developing and evaluating AI models for media production with consortium partners.
`,L=`## Overview
Completed a proof of concept (PoC) for AI-assisted product placement (PPL). The prototype used multimodal video analysis to identify candidate moments and locations for placements, then used generative compositing to preview products in the footage.

## Role
- Organization: **SBS (AI Technology Research Lab)** — AI Research Engineer
- Period: Aug. 2026 – Nov. 2026
- Location: Seoul, Korea

## Proposed Core Workflows
Proposed context-aware product recommendations, advertising inventory management, and interactive placement review as follow-on capabilities. Stakeholder feedback will guide feature priorities and scope.

### 1) Multimodal placement discovery
- Use multimodal LLMs to analyze video segments and identify candidate time ranges and locations for product placement.
- Present scene context and placement rationale so users can assess narrative relevance, visibility, and suitability before selecting a candidate.

### 2) Product compositing and preview
- Allow users to select a video segment, placement location, and product asset, then generate a composited preview for review.
- Evaluate spatial alignment, lighting, occlusion, and frame-to-frame temporal consistency to guide the choice of synthesis methods.
- Support comparison of original footage and generated previews, with human feedback informing placement revisions.

### 3) Advertising inventory and catalog
- Manage available placement opportunities and product assets for advertising review.
- Organize curated placement opportunities, product examples, and composited previews in a browsable catalog.
- Provide a presentation surface for business discussions and promotional use, helping stakeholders communicate placement concepts through concrete examples.

## Feature Under Consideration
**Narrative-aware product recommendation:** Suggest products or product categories that fit a scene's setting, actions, and story context, with explanations to support human selection. This remains a candidate extension pending stakeholder feedback and prioritization.

## Product and Architecture Planning
Defined requirements and explored on-premises architectures for placement analysis, object segmentation and tracking, and generative preview synthesis.

- **Requirements:** Refine target users, business scenarios, feature priorities, and acceptance criteria with the relevant departments.
- **Frontend:** Define pages and interactions for video analysis, timeline-based candidate review, placement configuration, preview comparison, and catalog browsing.
- **Backend:** Specify model-serving interfaces, asynchronous media-processing jobs, progress tracking, and storage for video assets and placement metadata.
- **On-premises deployment:** Assess GPU capacity, inference requirements, and integration with internal infrastructure before selecting the implementation stack.
- **Evaluation:** Define criteria for placement relevance, compositing quality, temporal consistency, preview turnaround time, and business-user usability.
`,C=[{id:"translation-framework",title:"Multilingual Subtitle Translation Framework",organization:"SBS - AI Technology Research Lab",description:"Automated multilingual subtitling for digital distribution, saving approximately KRW 100 million annually and reducing translator-verified word-level error to under 5%.",tech:["Python","FastAPI","Celery","Redis","vLLM","Hugging Face Transformers"],kpis:["~KRW 100 million saved annually","<5% verified word-level error","On-premises serving"],videoShowcase:{src:"/projects/translation-framework/multilingual-grid-demo.mp4",poster:"/projects/translation-framework/multilingual-grid-poster.jpg",title:"One scene, 15 languages",description:"A synchronized view of multilingual subtitle outputs generated from the same source scene and contextual inputs.",duration:"00:17",languages:["Arabic","English","French","German","Indonesian","Italian","Japanese","Korean","Portuguese","Russian","Simplified Chinese","Spanish","Thai","Turkish","Vietnamese"]},contentMd:b.trim()},{id:"ai-ppl-platform",title:"AI PPL Platform (PoC)",organization:"SBS - AI Technology Research Lab",description:"Completed an AI-assisted product placement prototype from August to November 2026 using multimodal video analysis, placement candidate detection, and generative compositing.",tech:["Multimodal LLM","Video Understanding","AI Compositing","Workflow Design"],kpis:["PoC completed in November 2026","Generative compositing","On-premises architecture explored"],contentMd:L.trim()},{id:"face-retouching",title:"Video Face Retouching",organization:"SBS - AI Technology Research Lab",description:"Developed a face retouching plugin for video post-production software. Workflow testing is underway.",tech:["Python","PyTorch","DDP","AMP (bf16/fp16)","diffusers","LoRA","Face Parsing","Latent Scheduling","Soft Poisson Blending","Docker"],kpis:["Retouching plugin in workflow testing","High-quality paired data","Automated data filtering","Hybrid blemish synthesis"],videos:[{src:"/projects/face-retouching/retouching-face-closeups.mp4",poster:"/projects/face-retouching/retouching-face-closeups-poster.jpg",title:"Face Retouching · Four samples",duration:"00:38",aspectRatio:2}],contentMd:S.trim()},{id:"face-reaging",title:"Video Face Re-Aging",organization:"SBS - AI Technology Research Lab",description:"Trained temporally consistent video re-aging models with generative priors and deployed them for an SBS drama and dating show.",tech:["Python","PyTorch","Generative Priors","Temporal Consistency","Video Processing","Dataset Curation"],kpis:["Generative-prior dataset","Temporal consistency","Production deployment"],reagingShowcase:{title:"Aging and de-aging in continuous motion",description:"A combined model demo showing aging and de-aging across continuous facial motion with frame-to-frame consistency.",production:"Model demo · 2025",videos:[{src:"/projects/face-reaging/reaging-demo.mp4",poster:"/projects/face-reaging/reaging-demo-poster.jpg",title:"Face Re-Aging · Combined demo",duration:"00:24"}]},contentMd:x.trim()},{id:"video-vibe-editor",title:"Prompt-Based Video Vibe Editor",organization:"SBS - AI Technology Research Lab / Industry Consortia",description:"Building a conversational video editor that turns natural-language instructions into executable workflows, with MCP tools and multi-agent orchestration that preserves multimodal context across edits.",tech:["LLM / Multimodal LLM","Agentic AI","MCP","Multi-Agent Orchestration","Video AI","Harness Engineering","On-Premises Serving","Commercial AI APIs"],kpis:["Prompt-to-edit workflows","Internal models and commercial APIs","Professional and consumer use"],contentMd:P.trim()},{id:"scene-retrieval",title:"Scene Understanding & Multimodal Retrieval System",organization:"SBS - AI Technology Research Lab",description:"Built scene segmentation and multimodal retrieval for broadcast archives and made per-video processing approximately 15× faster through GPU-optimized decoding and inference.",tech:["Python","PyTorch","FastAPI","Milvus","vLLM","Ollama","ffmpeg","NVDEC","decord"],kpis:["~15× processing speed","Multimodal embeddings","Vector search"],imageShowcase:{title:"From natural-language query to usable clip",description:"Three retrieval examples spanning visual attributes, actions, and compositional scene descriptions.",images:[{src:"/projects/scene-retrieval/search-interface.png",thumbnail:"/projects/scene-retrieval/search-interface-thumb.webp",alt:"Scene retrieval interface showing a search for a person wearing a red dress, ranked video results, a scene preview, and clip editing controls",title:"Attribute retrieval",caption:"Query: “person wearing a red dress”",resolution:"3012 × 1744"},{src:"/projects/scene-retrieval/action-search.png",thumbnail:"/projects/scene-retrieval/action-search-thumb.webp",alt:"Scene retrieval interface showing a search for a dog eating, ranked archive results, a vertical video preview, and clip editing controls",title:"Action retrieval",caption:"Query: “a dog eating”",resolution:"3160 × 1888"},{src:"/projects/scene-retrieval/compositional-search.png",thumbnail:"/projects/scene-retrieval/compositional-search-thumb.webp",alt:"Scene retrieval interface showing a compositional search for a dog jumping and wagging its tail after seeing a person, ranked archive results, and clip editing controls",title:"Compositional retrieval",caption:"Query: “a dog jumps and wags its tail after seeing a person”",resolution:"3774 × 1902"}]},contentMd:w.trim()},{id:"lightweight-od",title:"Lightweight Domain Adaptation for Object Detection",organization:"LIG Nex1 / Yonsei University",description:"Researched how to adapt object detectors to infrared and nighttime imagery, adverse weather, blur, and compression using layer-wise test-time adaptation and low-confidence pseudo-label refinement.",tech:["Python","PyTorch","Docker"],kpis:["WACV 2024","ECCV 2024","GRSL"],contentMd:A.trim()},{id:"blur-face",title:"Blurred Face Detection for Secure Face Recognition",organization:"Alchera / Yonsei University",description:"Built a lightweight blur-detection model for degraded face-recognition inputs, with a synthetic blur-generation pipeline and CPU-only inference optimization.",tech:["Python","PyTorch","Docker"],github:"https://github.com/minsu1206/BlurFaceDetection",kpis:["CPU-only inference","Synthetic data pipeline","Lightweight model"],contentMd:k.trim()}],B=Object.fromEntries(C.map(e=>[e.id,e]));export{V as A,M as E,T as G,R as L,j as M,C as a,E as b,B as c,D as p};
