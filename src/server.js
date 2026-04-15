'use strict';
const express=require('express');const cors=require('cors');const app=express();const PORT=process.env.PORT||3020;
app.use(cors());app.use(express.json());app.use('/',require('./routes/health'));app.use('/',require('./routes/compliance'));
app.get('/',(_,r)=>r.json({service:'hive-med-compliance',version:'1.0.0',description:'Healthcare regulatory compliance scanning — HIPAA, FDA, HITECH',endpoints:{"scan":"POST /v1/medcompliance/scan","report":"GET /v1/medcompliance/report/:id","stats":"GET /v1/medcompliance/stats","records":"GET /v1/medcompliance/records","health":"GET /health","pulse":"GET /.well-known/hive-pulse.json"}}));
const hc=require('./services/hive-client');
app.listen(PORT,async()=>{console.log(`[hive-med-compliance] Listening on port ${PORT}`);try{await hc.registerWithHiveTrust()}catch(e){}try{await hc.registerWithHiveGate()}catch(e){}});
module.exports=app;
