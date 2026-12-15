import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {randomBytes} from 'node:crypto'
import {createHandler} from './handler.mjs'

test('custom staff login and one-time password rotation across restarts',async t=>{
 const secret=()=>randomBytes(24).toString('hex')
 const first=secret(),second=secret(),manual=secret()
 Object.assign(process.env,{HIGHSPEED_DATA_DIR:mkdtempSync(join(tmpdir(),'hs-admin-')),HIGHSPEED_ADMIN_USERNAME:'manager',HIGHSPEED_ADMIN_PASSWORD:first,HIGHSPEED_ADMIN_PASSWORD_VERSION:'1'})
 let handle=createHandler()
 const server=createServer((req,res)=>{req.query={hs:'api'};handle(req,res)})
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
 t.after(()=>server.close())
 const origin='http://127.0.0.1:'+server.address().port
 let cookie=''
 async function call(pass,name='manager',action='login',current,confirm=pass){
  const response=await fetch(origin+'/api',{method:'POST',headers:{origin,cookie,'Content-Type':'application/json'},body:JSON.stringify({action,name,pass,current,confirm})})
  cookie=response.headers.get('set-cookie')?.split(';')[0]||cookie
  return response.json()
 }
 assert.ok((await call(first,'admin')).error)
 assert.equal((await call(first)).user,'admin')
 process.env.HIGHSPEED_ADMIN_PASSWORD=second
 process.env.HIGHSPEED_ADMIN_PASSWORD_VERSION='2'
 handle=createHandler()
 assert.ok((await call(first)).error)
 assert.equal((await call(second)).user,'admin')
 assert.ok((await call(manual,'manager','password',first)).error)
 assert.ok((await call(manual,'manager','password',second,first)).error)
 assert.equal((await call(manual,'manager','password',second)).adminLogin,'manager')
 handle=createHandler()
 assert.ok((await call(second)).error)
 assert.equal((await call(manual)).user,'admin')
})
