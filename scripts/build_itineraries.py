import pathlib,zipfile,xml.etree.ElementTree as E,re,json
root=pathlib.Path(__file__).resolve().parents[1]
ns={'w':'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
plans=[]
for p in sorted((root/'DOCS').glob('*.docx')):
 r=E.fromstring(zipfile.ZipFile(p).read('word/document.xml'))
 lines=[''.join(t.text or '' for t in n.findall('.//w:t',ns)).strip() for n in r.findall('.//w:p',ns)]
 lines=[s for s in lines if s]
 plan={'id':'v2' if 'V2' in p.name else 'v1','name':'Costa de Kyoto · Amanohashidate + Ine' if 'V2' in p.name else 'Ruta original · Kobe con calma','file':p.name,'route':lines[2],'days':[],'sections':[]}
 current=None
 for s in lines[3:]:
  m=re.search(r'(\d{1,2}) DE (DESEMBRE|GENER)\s*[—–]',s)
  if m:
   current={'date':f"{2026 if m[2]=='DESEMBRE' else 2027}-{12 if m[2]=='DESEMBRE' else 1:02d}-{int(m[1]):02d}",'title':s.split('—',1)[-1].strip(),'lines':[]};plan['days'].append(current)
  elif any(x in s for x in ['RESUM D’ALLOTJAMENTS','MOMENTS ESPECIALS','RESERVES IMPORTANTS']) or s=='HOTELS:':
   current={'title':s,'lines':[]};plan['sections'].append(current)
  elif current is not None:current['lines'].append(s)
 assert len(plan['days'])==23,(p,len(plan['days']))
 plans.append(plan)
(root/'assets'/'itineraries.js').write_text('window.ITINERARIES = '+json.dumps(plans,ensure_ascii=False,indent=2)+';\n',encoding='utf-8')
print('Generados',len(plans),'itinerarios;',*[len(p['days']) for p in plans],'días')
