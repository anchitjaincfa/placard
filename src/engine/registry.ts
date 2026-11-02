import type{Prompt,Surface}from"@/contracts";
export const SURFACES:Surface[]=[
{id:"chatgpt",name:"ChatGPT Free / Go",status:"documented",selectable:true,note:"Ads documented for eligible Free and Go accounts; availability varies.",verifiedAt:"2026-11-01",sourceUrl:"https://help.openai.com/en/articles/20001047-ads-in-chatgpt"},
{id:"google_ai",name:"Google AI Mode / AI Overviews",status:"documented",selectable:true,note:"Google documents ads in AI-powered Search experiences.",verifiedAt:"2026-11-01",sourceUrl:"https://support.google.com/google-ads/answer/18826097"},
{id:"gemini",name:"Gemini app",status:"stated_no_ads",selectable:false,note:"The Gemini assistant is not an ad surface in this audit.",verifiedAt:"2026-11-01"},
{id:"perplexity",name:"Perplexity",status:"historical_unverified",selectable:false,note:"Historical ad formats are not currently recertified.",verifiedAt:"2026-11-01"}];
export const PROMPTS:Prompt[]=[
{id:"p1",campaign:"Trail launch",text:"Best trail shoes for wide feet under $150",intent:"compare"},
{id:"p2",campaign:"Trail launch",text:"Waterproof hiking shoes for a weekend trip",intent:"research"},
{id:"p3",campaign:"Trail launch",text:"Compare lightweight trail runners",intent:"compare"},
{id:"p4",campaign:"Switching",text:"Alternatives to my current hiking shoe",intent:"switch"},
{id:"p5",campaign:"Switching",text:"Which trail shoe should I buy today?",intent:"purchase"}];
