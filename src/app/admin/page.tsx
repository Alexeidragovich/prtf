'use client'
import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'

export default function Admin() {
  const [pass, setPass] = useState('')
  const [authed, setAuthed] = useState(false)
  const [projects, setProjects] = useState<any[]>([])
  const [form, setForm] = useState({ title:'', description:'', category:'', tech_stack:'', github_link:'', live_link:'', is_case_study:false })

  const load = async () => {
    const { data } = await supabase.from('projects').select('*').order('id', { ascending: false })
    setProjects(data || [])
  }
  useEffect(()=>{ if(authed) load() }, [authed])

  const login = () => {
    if(pass === 'admin123') setAuthed(true)
    else alert('كلمة السر غلط')
  }

  const addProject = async (e:any) => {
    e.preventDefault()
    const { error } = await supabase.from('projects').insert([{
      ...form,
      tech_stack: form.tech_stack.split(',').map(s=>s.trim()).filter(Boolean)
    }])
    if(error) alert(error.message)
    else { alert('اتضاف ✅'); setForm({ title:'', description:'', category:'', tech_stack:'', github_link:'', live_link:'', is_case_study:false }); load() }
  }

  const del = async (id:number) => {
    if(!confirm('تمسح المشروع ده؟')) return
    await supabase.from('projects').delete().eq('id', id)
    load()
  }

  if(!authed) return (
    <div style={{maxWidth:400, margin:'100px auto', padding:20}}>
      <h1>دخول الأدمن</h1>
      <input type="password" placeholder="كلمة السر" value={pass} onChange={e=>setPass(e.target.value)} style={{width:'100%', padding:12, marginBottom:10, color:'black'}} />
      <button onClick={login} style={{width:'100%', padding:12, background:'black', color:'white'}}>دخول</button>
      <p>كلمة السر المبدئية: admin123</p>
    </div>
  )

  return (
    <div style={{maxWidth:800, margin:'40px auto', padding:20}}>
      <h1>لوحة الأدمن</h1>
      <form onSubmit={addProject} style={{display:'flex', flexDirection:'column', gap:10}}>
        <input required placeholder="عنوان المشروع" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} style={{padding:10, color:'black'}} />
        <textarea required placeholder="الوصف" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} style={{padding:10, color:'black'}} />
        <input placeholder="التصنيف - مثلا Web" value={form.category} onChange={e=>setForm({...form, category:e.target.value})} style={{padding:10, color:'black'}} />
        <input placeholder="التقنيات - افصل بفاصلة , مثلا React, Next.js" value={form.tech_stack} onChange={e=>setForm({...form, tech_stack:e.target.value})} style={{padding:10, color:'black'}} />
        <input placeholder="رابط Github" value={form.github_link} onChange={e=>setForm({...form, github_link:e.target.value})} style={{padding:10, color:'black'}} />
        <input placeholder="رابط الموقع الحي" value={form.live_link} onChange={e=>setForm({...form, live_link:e.target.value})} style={{padding:10, color:'black'}} />
        <label><input type="checkbox" checked={form.is_case_study} onChange={e=>setForm({...form, is_case_study:e.target.checked})} /> ده Case Study؟</label>
        <button style={{padding:12, background:'black', color:'white'}}>اضافة مشروع</button>
      </form>
      <hr style={{margin:'30px 0'}} />
      <h2>المشاريع ({projects.length})</h2>
      {projects.map(p=>(
        <div key={p.id} style={{border:'1px solid #ccc', padding:10, marginBottom:10, display:'flex', justifyContent:'space-between'}}>
          <b>{p.title}</b>
          <button onClick={()=>del(p.id)} style={{background:'red', color:'white', padding:'5px 10px'}}>مسح</button>
        </div>
      ))}
    </div>
  )
}
