const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const crypto = require("crypto");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = Number(process.env.PORT || 3100);
app.disable("x-powered-by");
app.use(helmet({contentSecurityPolicy:{directives:{
  defaultSrc:["'self'"], scriptSrc:["'self'"], styleSrc:["'self'","'unsafe-inline'"],
  imgSrc:["'self'","data:"], connectSrc:["'self'"], objectSrc:["'none'"],
  frameAncestors:["'none'"], upgradeInsecureRequests: process.env.NODE_ENV==="production"?[]:null
}
    ADMIN_USERNAME=your_admin_username
ADMIN_PASSWORD=your_Admin01_password
SESSION_SECRET=your_long_random_secret                                  }}));
app.use(rateLimit({windowMs:60_000,max:120,standardHeaders:true,legacyHeaders:false}));
app.use(express.json({limit:"256kb"}));

app.get("/api/gpb/health",(req,res)=>res.json({
  service:"Global Pilgrim Bank API",status:"ok",mode:process.env.NODE_ENV||"development",
  payments:"not_connected",timestamp:new Date().toISOString()
}));

// Webhook receiver scaffold. Configure a provider-specific signature scheme before production.
// Never credit balances from an unverified webhook. Persist event IDs and enforce idempotency.
app.post("/api/gpb/webhooks/transfer",(req,res)=>{
  const secret=process.env.GPB_WEBHOOK_SECRET;
  if(!secret) return res.status(503).json({ok:false,error:"Webhook verification is not configured"});
  const signature=req.get("x-gpb-signature");
  if(!signature) return res.status(401).json({ok:false,error:"Missing webhook signature"});
  const raw=JSON.stringify(req.body);
  const expected=crypto.createHmac("sha256",secret).update(raw).digest("hex");
  const a=Buffer.from(signature),b=Buffer.from(expected);
  if(a.length!==b.length||!crypto.timingSafeEqual(a,b)) return res.status(401).json({ok:false,error:"Invalid signature"});
  const eventId=req.body && (req.body.event_id||req.body.id);
  if(!eventId) return res.status(400).json({ok:false,error:"Missing event identifier"});
  // TODO: store eventId under a unique constraint, validate amount/currency/recipient,
  // verify settlement with provider API, then post balanced ledger entries atomically.
  return res.status(202).json({ok:true,received:true,event_id:eventId,processed:false,message:"Verified event received; ledger processor not configured"});
});

app.use(express.static(path.join(__dirname,"public")));
app.get("*",(req,res)=>res.sendFile(path.join(__dirname,"public","index.html")));
app.listen(PORT,()=>console.log(`GPB prototype listening on http://localhost:${PORT}`));
